<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\BaseApiController;
use App\Models\Sale;
use App\Models\SaleItem;
use App\Models\Product;
use App\Models\Contact;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SalesController extends BaseApiController
{
    public function index(Request $request)
    {
        $query = Sale::with(['contact', 'items.product']);

        // Filtering
        if ($request->has('contact_id')) {
            $query->where('contact_id', $request->contact_id);
        }
        if ($request->has('date_start') && $request->has('date_end')) {
            $query->byDateRange($request->date_start, $request->date_end);
        }
        if ($request->has('payment_status')) {
            $query->byPaymentStatus($request->payment_status);
        }
        if ($request->has('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('order_number', 'like', '%' . $request->search . '%')
                  ->orWhereHas('contact', function ($q) use ($request) {
                      $q->where('full_name', 'like', '%' . $request->search . '%');
                  });
            });
        }

        $perPage = $request->filled('per_page') ? $request->per_page : 15;
        $sales = $query->paginate($perPage);

        return $this->successResponse($sales);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'contact_id' => 'required|exists:contacts,id',
            'date' => 'required|date',
            'due_date' => 'nullable|date|after_or_equal:date',
            'subtotal' => 'required|numeric|min:0',
            'tax' => 'nullable|numeric|min:0',
            'discount' => 'nullable|numeric|min:0',
            'total' => 'required|numeric|min:0',
            'payment_status' => 'required|in:pending,partial,paid,overpaid',
            'notes' => 'nullable|string',
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.unit_price' => 'required|numeric|min:0',
        ]);

        if ($validator->fails()) {
            return $this->errorResponse('Validation failed', $validator->errors()->all(), 422);
        }

        // Calculate totals
        $subtotal = 0;
        $tax = 0;
        $discount = 0;

        $sale = Sale::create([
            'contact_id' => $request->contact_id,
            'date' => $request->date,
            'due_date' => $request->due_date,
            'subtotal' => $subtotal,
            'tax' => $tax,
            'discount' => $discount,
            'total' => $request->total,
            'payment_status' => $request->payment_status,
            'notes' => $request->notes,
        ]);

        // Create sale items
        foreach ($request->items as $item) {
            $product = Product::find($item['product_id']);
            
            $itemTotal = $item['unit_price'] * $item['quantity'];
            
            SaleItem::create([
                'sale_id' => $sale->id,
                'product_id' => $item['product_id'],
                'quantity' => $item['quantity'],
                'unit_price' => $item['unit_price'],
                'total_price' => $itemTotal,
            ]);

            $subtotal += $itemTotal;
        }

        // Recalculate with tax and discount
        $sale->update([
            'subtotal' => $subtotal,
            'tax' => $subtotal * 0.15, // 15% VAT
            'discount' => $discount,
            'total' => $subtotal + ($subtotal * 0.15) - $discount,
        ]);

        return $this->successResponse($sale->load(['contact', 'items.product']), 'Sale created successfully', 201);
    }

    public function show($id)
    {
        $sale = Sale::with(['contact', 'items.product'])->find($id);

        if (!$sale) {
            return $this->notFoundResponse('Sale not found');
        }

        return $this->successResponse($sale);
    }

    public function update(Request $request, $id)
    {
        $sale = Sale::find($id);

        if (!$sale) {
            return $this->notFoundResponse('Sale not found');
        }

        $validator = Validator::make($request->all(), [
            'contact_id' => 'sometimes|required|exists:contacts,id',
            'date' => 'sometimes|required|date',
            'due_date' => 'nullable|date|after_or_equal:date',
            'subtotal' => 'sometimes|numeric|min:0',
            'tax' => 'sometimes|numeric|min:0',
            'discount' => 'sometimes|numeric|min:0',
            'total' => 'sometimes|numeric|min:0',
            'payment_status' => 'sometimes|in:pending,partial,paid,overpaid',
            'notes' => 'sometimes|string',
        ]);

        if ($validator->fails()) {
            return $this->errorResponse('Validation failed', $validator->errors()->all(), 422);
        }

        $sale->update($validator->validated());

        return $this->successResponse($sale->load(['contact', 'items.product']), 'Sale updated successfully');
    }

    public function destroy($id)
    {
        $sale = Sale::find($id);

        if (!$sale) {
            return $this->notFoundResponse('Sale not found');
        }

        // Delete items first
        $sale->items()->delete();

        $sale->delete();

        return $this->successResponse([], 'Sale deleted successfully');
    }
}