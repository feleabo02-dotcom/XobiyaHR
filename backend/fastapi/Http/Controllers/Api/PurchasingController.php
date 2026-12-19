<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\BaseApiController;
use App\Models\Purchase;
use App\Models\PurchaseItem;
use App\Models\Product;
use App\Models\Contact;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PurchasingController extends BaseApiController
{
    public function index(Request $request)
    {
        $query = Purchase::with(['supplier', 'items.product']);

        // Filtering
        if ($request->has('supplier_id')) {
            $query->where('supplier_id', $request->supplier_id);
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
                  ->orWhereHas('supplier', function ($q) use ($request) {
                      $q->where('full_name', 'like', '%' . $request->search . '%');
                  });
            });
        }

        $perPage = $request->filled('per_page') ? $request->per_page : 15;
        $purchases = $query->paginate($perPage);

        return $this->successResponse($purchases);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'supplier_id' => 'required|exists:contacts,id',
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

        $purchase = Purchase::create([
            'supplier_id' => $request->supplier_id,
            'date' => $request->date,
            'due_date' => $request->due_date,
            'subtotal' => $subtotal,
            'tax' => 0,
            'discount' => 0,
            'total' => $request->total,
            'payment_status' => $request->payment_status,
            'notes' => $request->notes,
        ]);

        // Create purchase items
        foreach ($request->items as $item) {
            $product = Product::find($item['product_id']);
            
            $itemTotal = $item['unit_price'] * $item['quantity'];
            
            PurchaseItem::create([
                'purchase_id' => $purchase->id,
                'product_id' => $item['product_id'],
                'quantity' => $item['quantity'],
                'unit_price' => $item['unit_price'],
                'total_price' => $itemTotal,
            ]);

            $subtotal += $itemTotal;
        }

        // Recalculate
        $purchase->update([
            'subtotal' => $subtotal,
            'tax' => $subtotal * 0.05, // 5% tax
            'discount' => 0,
            'total' => $subtotal + ($subtotal * 0.05),
        ]);

        return $this->successResponse($purchase->load(['supplier', 'items.product']), 'Purchase created successfully', 201);
    }

    public function show($id)
    {
        $purchase = Purchase::with(['supplier', 'items.product'])->find($id);

        if (!$purchase) {
            return $this->notFoundResponse('Purchase not found');
        }

        return $this->successResponse($purchase);
    }

    public function update(Request $request, $id)
    {
        $purchase = Purchase::find($id);

        if (!$purchase) {
            return $this->notFoundResponse('Purchase not found');
        }

        $validator = Validator::make($request->all(), [
            'supplier_id' => 'sometimes|required|exists:contacts,id',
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

        $purchase->update($validator->validated());

        return $this->successResponse($purchase->load(['supplier', 'items.product']), 'Purchase updated successfully');
    }

    public function destroy($id)
    {
        $purchase = Purchase::find($id);

        if (!$purchase) {
            return $this->notFoundResponse('Purchase not found');
        }

        // Delete items first
        $purchase->items()->delete();

        $purchase->delete();

        return $this->successResponse([], 'Purchase deleted successfully');
    }
}