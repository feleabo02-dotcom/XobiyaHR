<?php

namespace App\Http\Controllers\Api\Inventory;

use App\Http\Controllers\Api\ApiController;
use App\Models\Warehouse;
use App\Models\Product;
use App\Models\ProductCategory;
use App\Models\ProductUnit;
use Illuminate\Http\Request;

class WarehouseController extends ApiController
{
    /**
     * Display a listing of warehouses.
     */
    public function index(Request $request)
    {
        $query = Warehouse::query();

        // Filter by active only
        if ($request->filled('active')) {
            $query->where('is_active', $request->boolean('active'));
        }

        // Paginate
        $perPage = $request->filled('per_page') ? (int)$request->per_page : 20;
        $warehouses = $query->when(
            $request->filled('search'),
            fn ($q, $s) => $q->where('name', 'like', "%{$s}%")
                ->orWhere('code', 'like', "%{$s}%")
                ->orWhere('city', 'like', "%{$s}%"),
            fn ($q) => $q
        )
            ->orderBy('sequence', 'asc')
            ->orderBy('name', 'asc')
            ->paginate($perPage);

        return $this->successResponse($warehouses->items(), $warehouses->total(), $warehouses->page(), $perPage);
    }

    /**
     * Store a newly created warehouse.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:200',
            'code' => 'nullable|string|max:20|unique:warehouses',
            'description' => 'nullable|string',
            'address_line1' => 'nullable|string|max:200',
            'address_line2' => 'nullable|string|max:200',
            'city' => 'nullable|string|max:100',
            'state_region' => 'nullable|string|max:100',
            'postal_code' => 'nullable|string|max:20',
            'country' => 'nullable|string|max:100',
            'is_active' => 'boolean',
            'sequence' => 'integer',
        ]);

        $warehouse = Warehouse::create($validated);

        return $this->successResponse($warehouse, 'Warehouse created successfully', 201);
    }

    /**
     * Display the specified warehouse.
     */
    public function show(Warehouse $warehouse)
    {
        return $this->successResponse($warehouse);
    }

    /**
     * Update the specified warehouse.
     */
    public function update(Request $request, Warehouse $warehouse)
    {
        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:200',
            'code' => 'sometimes|nullable|string|max:20|unique:warehouses,code,' . $warehouse->id,
            'description' => 'sometimes|nullable|string',
            'address_line1' => 'sometimes|nullable|string|max:200',
            'address_line2' => 'sometimes|nullable|string|max:200',
            'city' => 'sometimes|nullable|string|max:100',
            'state_region' => 'sometimes|nullable|string|max:100',
            'postal_code' => 'sometimes|nullable|string|max:20',
            'country' => 'sometimes|nullable|string|max:100',
            'is_active' => 'sometimes|boolean',
            'sequence' => 'sometimes|integer',
        ]);

        $warehouse->update($validated);

        return $this->successResponse($warehouse, 'Warehouse updated successfully');
    }

    /**
     * Remove the specified warehouse.
     */
    public function destroy(Warehouse $warehouse)
    {
        // Check if warehouse has products
        $productCount = $warehouse->products()->where('is_active', true)->count();

        if ($productCount > 0) {
            return $this->errorResponse('Cannot delete warehouse with active products', 422);
        }

        $warehouse->delete();

        return $this->successResponse(null, 'Warehouse deleted successfully');
    }

    /**
     * Get warehouse with product stock levels.
     */
    public function withStock(Request $request, Warehouse $warehouse)
    {
        $products = Product::whereHas('stockRecords', function ($q) use ($warehouse) {
            $q->where('warehouse_id', $warehouse->id);
        })
            ->where('is_active', true)
            ->with(['unit', 'category'])
            ->orderBy('name', 'asc')
            ->paginate($request->filled('per_page') ? (int)$request->per_page : 20);

        return $this->successResponse([
            'warehouse' => $warehouse,
            'products' => $products->items(),
            'total' => $products->total(),
        ]);
    }
}