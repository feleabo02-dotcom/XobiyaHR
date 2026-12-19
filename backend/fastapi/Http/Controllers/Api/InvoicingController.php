<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\BaseApiController;
use App\Models\Invoice;
use App\Models\InvoiceLineItem;
use App\Models\Contact;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class InvoicingController extends BaseApiController
{
    public function index(Request $request)
    {
        $query = Invoice::with(['contact', 'lineItems']);

        // Filtering
        if ($request->has('contact_id')) {
            $query->where('contact_id', $request->contact_id);
        }
        if ($request->has('status')) {
            $query->byStatus($request->status);
        }
        if ($request->has('date_start') && $request->has('date_end')) {
            $query->whereBetween('date', [$request->date_start, $request->date_end]);
        }
        if ($request->has('over_due')) {
            $query->overDue();
        }

        $perPage = $request->filled('per_page') ? $request->per_page : 15;
        $invoices = $query->paginate($perPage);

        return $this->successResponse($invoices);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'contact_id' => 'required|exists:contacts,id',
            'date' => 'required|date',
            'due_date' => 'required|date|after_or_equal:date',
            'subtotal' => 'required|numeric|min:0',
            'tax' => 'nullable|numeric|min:0',
            'discount' => 'nullable|numeric|min:0',
            'total' => 'required|numeric|min:0',
            'payment_status' => 'required|in:pending,partial,paid',
            'notes' => 'nullable|string',
            'line_items' => 'required|array|min:1',
            'line_items.*.product_id' => 'sometimes|exists:products,id',
            'line_items.*.description' => 'sometimes|required|string',
            'line_items.*.quantity' => 'sometimes|required|integer|min:1',
            'line_items.*.unit_price' => 'sometimes|required|numeric|min:0',
        ]);

        if ($validator->fails()) {
            return $this->errorResponse('Validation failed', $validator->errors()->all(), 422);
        }

        // Calculate totals from line items
        $subtotal = 0;
        foreach ($request->line_items as $item) {
            $subtotal += $item['unit_price'] * $item['quantity'];
        }
        $tax = $subtotal * 0.15; // 15% VAT
        $discount = $request->discount ?? 0;
        $total = $subtotal + $tax - $discount;

        $invoice = Invoice::create([
            'invoice_number' => 'INV-' . now()->timestamp,
            'contact_id' => $request->contact_id,
            'date' => $request->date,
            'due_date' => $request->due_date,
            'subtotal' => $subtotal,
            'tax' => $tax,
            'discount' => $discount,
            'total' => $total,
            'payment_status' => $request->payment_status,
            'notes' => $request->notes,
        ]);

        // Create line items
        foreach ($request->line_items as $item) {
            InvoiceLineItem::create([
                'invoice_id' => $invoice->id,
                'description' => $item['description'] ?? $item['product_id'] ? Product::find($item['product_id'])->name : 'Service',
                'quantity' => $item['quantity'],
                'unit_price' => $item['unit_price'],
                'total_price' => $item['unit_price'] * $item['quantity'],
            ]);
        }

        // Recalculate totals
        $invoice->refresh(); // Reload to get updated totals

        return $this->successResponse($invoice->load(['contact', 'lineItems']), 'Invoice created successfully', 201);
    }

    public function show($id)
    {
        $invoice = Invoice::with(['contact', 'lineItems'])->find($id);

        if (!$invoice) {
            return $this->notFoundResponse('Invoice not found');
        }

        return $this->successResponse($invoice);
    }

    public function update(Request $request, $id)
    {
        $invoice = Invoice::find($id);

        if (!$invoice) {
            return $this->notFoundResponse('Invoice not found');
        }

        $validator = Validator::make($request->all(), [
            'contact_id' => 'sometimes|required|exists:contacts,id',
            'date' => 'sometimes|required|date',
            'due_date' => 'sometimes|required|date|after_or_equal:date',
            'subtotal' => 'sometimes|numeric|min:0',
            'tax' => 'sometimes|numeric|min:0',
            'discount' => 'sometimes|numeric|min:0',
            'total' => 'sometimes|numeric|min:0',
            'payment_status' => 'sometimes|in:pending,partial,paid',
            'notes' => 'sometimes|string',
        ]);

        if ($validator->fails()) {
            return $this->errorResponse('Validation failed', $validator->errors()->all(), 422);
        }

        $invoice->update($validator->validated());

        return $this->successResponse($invoice->load(['contact', 'lineItems']), 'Invoice updated successfully');
    }

    public function destroy($id)
    {
        $invoice = Invoice::find($id);

        if (!$invoice) {
            return $this->notFoundResponse('Invoice not found');
        }

        // Delete line items first
        $invoice->lineItems()->delete();

        $invoice->delete();

        return $this->successResponse([], 'Invoice deleted successfully');
    }
}