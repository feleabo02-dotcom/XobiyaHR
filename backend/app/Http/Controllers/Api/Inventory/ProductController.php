<?php

namespace App\Http\Controllers\Api\Inventory;

use App\Http\Controllers\Api\ApiController;
use App\Models\Product;
use App\Models\ProductCategory;
use App\Models\ProductUnit;
use App\Models\Warehouse;
use Illuminate\Http\Request;

class ProductController extends ApiController
{
    /**
     * Display a listing of products.
     */
    public function index(Request $request)
    {
        $query = Product::with(['category', 'unit', 'stockRecords.warehouse']);

        // Filter by active only
        if ($request->filled('active')) {
            $query->where('is_active', true);
        }

        // Filter by low stock
        if ($request->filled('low_stock')) {
            $query->lowStock();
        }

        // Filter by out of stock
        if ($request->filled('out_of_stock')) {
            $query->where('stock_quantity', 0);
        }

        // Search
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('sku', 'like', "%{$search}%")
                    ->orWhere('barcode', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        // Filter by category
        if ($request->filled('category_id')) {
            $query->where('category_id', $request->category_id);
        }

        // Filter by warehouse stock
        if ($request->filled('warehouse_id')) {
            $query->whereHas('stockRecords', function ($q) use ($request) {
                $q->where('warehouse_id', $request->warehouse_id)
                    ->where('current_quantity', '<=', $request->filled('low_stock') ? 'minimum_stock' : '>0');
            });
        }

        // Paginate
        $perPage = $request->filled('per_page') ? (int)$request->per_page : 20;
        $products = $query->orderBy('name', 'asc')
            ->paginate($perPage);

        return $this->successResponse($products->items(), $products->total(), $products->page(), $perPage);
    }

    /**
     * Store a newly created product.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'sku' => 'required|string|max:50|unique:products',
            'name' => 'required|string|max:200',
            'amharic_name' => 'nullable|string|max:200',
            'description' => 'nullable|string',
            'category_id' => 'nullable|exists:product_categories,id',
            'unit_id' => 'nullable|exists:product_units,id',
            'cost_price' => 'nullable|decimal:2',
            'sale_price' => 'required|decimal:2',
            'stock_quantity' => 'integer|default:0',
            'minimum_stock' => 'integer|default:5',
            'maximum_stock' => 'nullable|integer',
            'track_inventory' => 'boolean',
            'is_active' => 'boolean',
            'barcode' => 'nullable|string|max:100',
            'metadata' => 'nullable|json',
        ]);

        $product = Product::create($validated);

        // Initialize stock record if tracking inventory
        if ($product->track_inventory) {
            $product->stockRecords()->create([
                'warehouse_id' => 1, // Default warehouse
                'minimum_quantity' => $validated['minimum_stock'] ?? 5,
            ]);
        }

        return $this->successResponse($product, 'Product created successfully', 201);
    }

    /**
     * Display the specified product.
     */
    public function show(Product $product)
    {
        $product->load(['category', 'unit', 'stockRecords.warehouse']);

        return $this->successResponse($product);
    }

    /**
     * Update the specified product.
     */
    public function update(Request $request, Product $product)
    {
        $validated = $request->validate([
            'sku' => 'sometimes|required|string|max:50|unique:products,sku,' . $product->id,
            'name' => 'sometimes|required|string|max:200',
            'amharic_name' => 'sometimes|nullable|string|max:200',
            'description' => 'sometimes|nullable|string',
            'category_id' => 'sometimes|nullable|exists:product_categories,id',
            'unit_id' => 'sometimes|nullable|exists:product_units,id',
            'cost_price' => 'sometimes|nullable|decimal:2',
            'sale_price' => 'sometimes|required|decimal:2',
            'stock_quantity' => 'sometimes|integer',
            'minimum_stock' => 'sometimes|integer',
            'maximum_stock' => 'sometimes|nullable|integer',
            'track_inventory' => 'sometimes|boolean',
            'is_active' => 'sometimes|boolean',
            'barcode' => 'sometimes|nullable|string|max:100',
            'metadata' => 'sometimes|nullable|json',
        ]);

        $product->update($validated);

        // Re-initialize stock record if tracking inventory status changed
        if (isset($validated['track_inventory']) && $validated['track_inventory'] && $product->stockRecords->isEmpty()) {
            $product->stockRecords()->create([
                'warehouse_id' => 1,
                'minimum_quantity' => $validated['minimum_stock'] ?? 5,
            ]);
        }

        return $this->successResponse($product, 'Product updated successfully');
    }

    /**
     * Remove the specified product.
     */
    public function destroy(Product $product)
    {
        // Check if product has stock movements
        $movementCount = $product->inventoryMovements()->count();

        if ($movementCount > 0) {
            return $this->errorResponse('Cannot delete product with inventory movements', 422);
        }

        $product->delete();

        return $this->successResponse(null, 'Product deleted successfully');
    }

    /**
     * Get product with current stock level.
     */
    public function stockLevel(Product $product)
    {
        $warehouseId = request()->filled('warehouse_id') ? (int)request()->warehouse_id : 1;
        $stock = $product->stockRecords()
            ->when($warehouseId !== 1, fn ($q) => $q->where('warehouse_id', $warehouseId))
            ->first();

        return $this->successResponse([
            'product' => $product,
            'warehouse_id' => $warehouseId,
            'current_quantity' => $stock ? $stock->current_quantity : 0,
            'minimum_quantity' => $stock ? $stock->minimum_quantity : 5,
            'maximum_quantity' => $stock ? $stock->maximum_quantity : null,
            'is_low_stock' => $stock ? $stock->isLowStock() : false,
        ]);
    }

    /**
     * Update stock quantity.
     */
    public function updateStock(Request $request, Product $product)
    {
        $validated = $request->validate([
            'quantity' => 'required|integer',
            'warehouse_id' => 'sometimes|integer|exists:warehouses,id',
            'reason' => 'sometimes|string',
            'notes' => 'nullable|string',
        ]);

        $warehouseId = $validated['warehouse_id'] ?? 1;

        // Find or create stock record
        $stock = $product->stockRecords()
            ->when($warehouseId !== 1, fn ($q) => $q->where('warehouse_id', $warehouseId))
            ->first();

        if (!$stock) {
            $stock = $product->stockRecords()->create([
                'warehouse_id' => $warehouseId,
                'minimum_quantity' => $product->minimum_stock ?? 5,
            ]);
        }

        $oldQuantity = $stock->current_quantity;
        $stock->current_quantity = $validated['quantity'];
        $stock->save();

        // Record the movement
        $userId = auth()->id() ?? 1;
        $product->inventoryMovements()->create([
            'from_warehouse_id' => $stock->warehouse_id,
            'to_warehouse_id' => $stock->warehouse_id,
            'quantity' => $stock->diff($validated['quantity']),
            'movement_type' => 'adjustment',
            'reference_type' => 'inventory_adjustment',
            'reference_id' => null,
            'notes' => $validated['notes'] ?? 'Stock adjustment',
            'user_id' => $userId,
        ]);

        return $this->successResponse([
            'product' => $product,
            'stock' => $stock,
            'old_quantity' => $oldQuantity,
            'new_quantity' => $validated['quantity'],
        ]);
    }
}