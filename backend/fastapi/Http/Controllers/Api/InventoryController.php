<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\BaseApiController;
use App\Models\Stock;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class InventoryController extends BaseApiController
{
    public function index(Request $request)
    {
        $query = Stock::with('product');

        // Filtering
        if ($request->has('product_id')) {
            $query->where('product_id', $request->product_id);
        }
        if ($request->has('low_stock')) {
            $query->lowStock();
        }
        if ($request->has('over_stock')) {
            $query->overStock();
        }

        $perPage = $request->filled('per_page') ? $request->per_page : 15;
        $stocks = $query->paginate($perPage);

        return $this->successResponse($stocks);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'product_id' => 'required|exists:products,id',
            'location' => 'nullable|string|max:100',
            'current_quantity' => 'required|integer|min:0',
            'minimum_quantity' => 'required|integer|min:0',
            'maximum_quantity' => 'nullable|integer',
            'last_stocktake' => 'nullable|date',
            'notes' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return $this->errorResponse('Validation failed', $validator->errors()->all(), 422);
        }

        $stock = Stock::create($validator->validated());

        return $this->successResponse($stock, 'Stock record created successfully', 201);
    }

    public function show($id)
    {
        $stock = Stock::with('product')->find($id);

        if (!$stock) {
            return $this->notFoundResponse('Stock record not found');
        }

        return $this->successResponse($stock);
    }

    public function update(Request $request, $id)
    {
        $stock = Stock::find($id);

        if (!$stock) {
            return $this->notFoundResponse('Stock record not found');
        }

        $validator = Validator::make($request->all(), [
            'location' => 'sometimes|nullable|string|max:100',
            'current_quantity' => 'sometimes|required|integer|min:0',
            'minimum_quantity' => 'sometimes|required|integer|min:0',
            'maximum_quantity' => 'sometimes|integer',
            'last_stocktake' => 'sometimes|nullable|date',
            'notes' => 'sometimes|nullable|string',
        ]);

        if ($validator->fails()) {
            return $this->errorResponse('Validation failed', $validator->errors()->all(), 422);
        }

        $stock->update($validator->validated());

        return $this->successResponse($stock, 'Stock record updated successfully');
    }

    public function destroy($id)
    {
        $stock = Stock::find($id);

        if (!$stock) {
            return $this->notFoundResponse('Stock record not found');
        }

        $stock->delete();

        return $this->successResponse([], 'Stock record deleted successfully');
    }

    // Method to update stock quantity (used when sales/purchases happen)
    public function updateQuantity($id, $quantityChange, $request)
    {
        $stock = Stock::find($id);

        if (!$stock) {
            return $this->notFoundResponse('Stock record not found');
        }

        $stock->current_quantity = max(0, $stock->current_quantity + $quantityChange);
        
        if ($request->has('notes')) {
            $stock->notes = $request->notes;
        }

        $stock->save();

        return $this->successResponse($stock, 'Stock quantity updated successfully');
    }
}