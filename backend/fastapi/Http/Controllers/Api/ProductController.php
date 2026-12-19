<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\BaseApiController;
use App\Models\Product;
use App\Models\Category;
use App\Models\Unit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ProductController extends BaseApiController
{
    public function index(Request $request)
    {
        $query = Product::with(['category', 'unit']);

        // Filtering
        if ($request->has('active')) {
            $query->active();
        }
        if ($request->has('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('name', 'like', '%' . $request->search . '%')
                  ->orWhere('sku', 'like', '%' . $request->search . '%')
                  ->orWhere('barcode', 'like', '%' . $request->search . '%');
            });
        }
        if ($request->has('category_id')) {
            $query->byCategory($request->category_id);
        }
        if ($request->has('min_price')) {
            $query->where('cost_price', '>=', $request->min_price);
        }
        if ($request->has('max_price')) {
            $query->where('cost_price', '<=', $request->max_price);
        }
        if ($request->has('low_stock')) {
            $query->lowStock();
        }

        $perPage = $request->filled('per_page') ? $request->per_page : 15;
        $products = $query->paginate($perPage);

        return $this->successResponse($products);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'sku' => 'required|string|max:50|unique:products',
            'name' => 'required|string|max:200',
            'amharic_name' => 'nullable|string|max:200',
            'description' => 'nullable|string',
            'category_id' => 'nullable|exists:product_categories,id',
            'unit_id' => 'nullable|exists:product_units,id',
            'cost_price' => 'required|numeric|min:0',
            'sale_price' => 'required|numeric|min:0',
            'stock_quantity' => 'nullable|integer|min:0',
            'minimum_stock' => 'nullable|integer|min:0',
            'maximum_stock' => 'nullable|integer',
            'track_inventory' => 'boolean',
            'is_active' => 'boolean',
            'barcode' => 'nullable|string|max:100',
            'metadata' => 'nullable|json',
        ]);

        if ($validator->fails()) {
            return $this->errorResponse('Validation failed', $validator->errors()->all(), 422);
        }

        $product = Product::create($validator->validated());

        return $this->successResponse($product->load(['category', 'unit']), 'Product created successfully', 201);
    }

    public function show($id)
    {
        $product = Product::with(['category', 'unit'])->find($id);

        if (!$product) {
            return $this->notFoundResponse('Product not found');
        }

        return $this->successResponse($product);
    }

    public function update(Request $request, $id)
    {
        $product = Product::find($id);

        if (!$product) {
            return $this->notFoundResponse('Product not found');
        }

        $validator = Validator::make($request->all(), [
            'sku' => 'sometimes|required|string|max:50|unique:products,sku,' . $product->id,
            'name' => 'sometimes|required|string|max:200',
            'amharic_name' => 'nullable|string|max:200',
            'description' => 'nullable|string',
            'category_id' => 'sometimes|exists:product_categories,id',
            'unit_id' => 'sometimes|exists:product_units,id',
            'cost_price' => 'sometimes|numeric|min:0',
            'sale_price' => 'sometimes|numeric|min:0',
            'stock_quantity' => 'sometimes|integer|min:0',
            'minimum_stock' => 'sometimes|integer|min:0',
            'maximum_stock' => 'sometimes|integer',
            'track_inventory' => 'sometimes|boolean',
            'is_active' => 'sometimes|boolean',
            'barcode' => 'sometimes|string|max:100',
            'metadata' => 'sometimes|json',
        ]);

        if ($validator->fails()) {
            return $this->errorResponse('Validation failed', $validator->errors()->all(), 422);
        }

        $product->update($validator->validated());

        return $this->successResponse($product->load(['category', 'unit']), 'Product updated successfully');
    }

    public function destroy($id)
    {
        $product = Product::find($id);

        if (!$product) {
            return $this->notFoundResponse('Product not found');
        }

        $product->delete();

        return $this->successResponse([], 'Product deleted successfully');
    }
}