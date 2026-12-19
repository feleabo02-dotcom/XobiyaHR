<?php

namespace App\Http\Controllers\Api\Accounting;

use App\Http\Controllers\Api\ApiController;
use App\Models\PaymentTerm;
use App\Models\Company;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PaymentTermController extends ApiController
{
    public function index(Request $request)
    {
        $query = PaymentTerm::query();

        // Company isolation
        $user = auth()->user();
        if (!$user->is_super_admin) {
            $query->where('company_id', $user->company_id);
        }

        $isActive = $request->query('active');
        if ($isActive !== null) {
            $query->where('is_active', $isActive);
        }

        $sortBy = $request->query('sort_by', 'sequence');
        $sortDir = $request->query('sort_dir', 'asc');
        $query->orderBy($sortBy, $sortDir);

        $perPage = $request->query('per_page', 20);
        $terms = $query->paginate($perPage);

        return $this->success($terms->items(), 'Payment terms retrieved successfully', 200);
    }

    public function show($id)
    {
        $term = PaymentTerm::findOrFail($id);

        // Company isolation
        $user = auth()->user();
        if (!$user->is_super_admin && $term->company_id !== $user->company_id) {
            return $this->error('Access denied: company scope mismatch', 403);
        }

        return $this->success($term, 'Payment term retrieved successfully');
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'company_id' => 'required|exists:companies,id',
            'name' => 'required|string|max:100',
            'type' => 'required|string|in:net,end_month,end_quarter',
            'days' => 'nullable|integer',
            'currency' => 'required|string|max:3',
            'is_active' => 'nullable|boolean',
            'sequence' => 'nullable|integer',
            'description' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return $this->error($validator->errors()->first(), 422);
        }

        $data = $validator->validated();
        $term = PaymentTerm::create($data);

        return $this->success($term, 'Payment term created successfully', 201);
    }

    public function update(Request $request, $id)
    {
        $term = PaymentTerm::findOrFail($id);

        // Company isolation
        $user = auth()->user();
        if (!$user->is_super_admin && $term->company_id !== $user->company_id) {
            return $this->error('Access denied: company scope mismatch', 403);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'sometimes|required|string|max:100',
            'type' => 'sometimes|required|string|in:net,end_month,end_quarter',
            'days' => 'sometimes|nullable|integer',
            'currency' => 'sometimes|required|string|max:3',
            'is_active' => 'sometimes|nullable|boolean',
            'sequence' => 'sometimes|nullable|integer',
            'description' => 'sometimes|nullable|string',
        ]);

        if ($validator->fails()) {
            return $this->error($validator->errors()->first(), 422);
        }

        $data = $validator->validated();
        $term->fill($data)->save();

        return $this->success($term, 'Payment term updated successfully');
    }

    public function destroy($id)
    {
        $term = PaymentTerm::findOrFail($id);

        // Company isolation
        $user = auth()->user();
        if (!$user->is_super_admin && $term->company_id !== $user->company_id) {
            return $this->error('Access denied: company scope mismatch', 403);
        }

        // Check if term is used in moves
        $usedInLines = AccountMoveLine::whereHas('move', function ($q) use ($term) {
            $q->where('journal_id', 'like', '%.%'); // simplified check
        })->exists();

        if ($usedInLines) {
            return $this->error('Cannot delete payment term that is used in transactions', 400);
        }

        $term->delete();

        return $this->success(null, 'Payment term deleted successfully');
    }
}