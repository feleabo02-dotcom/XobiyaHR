<?php

namespace App\Http\Controllers\Api\Accounting;

use App\Http\Controllers\Api\ApiController;
use App\Models\AccountTax;
use App\Models\Company;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AccountTaxController extends ApiController
{
    public function index(Request $request)
    {
        $query = AccountTax::query();

        // Company isolation
        $user = auth()->user();
        if (!$user->is_super_admin) {
            $query->where('company_id', $user->company_id);
        }

        // Filtering
        $category = $request->query('category');
        if ($category) {
            $query->where('category', $category);
        }

        $isActive = $request->query('active');
        if ($isActive !== null) {
            $query->where('is_active', $isActive);
        }

        $search = $request->query('search');
        if ($search) {
            $query->where('name', 'like', "%{$search}%")
                ->orWhere('tax_code', 'like', "%{$search}%");
        }

        $sortBy = $request->query('sort_by', 'sequence');
        $sortDir = $request->query('sort_dir', 'asc');
        $query->orderBy($sortBy, $sortDir);

        $perPage = $request->query('per_page', 20);
        $taxes = $query->paginate($perPage);

        return $this->success($taxes->items(), 'Taxes retrieved successfully', 200);
    }

    public function show($id)
    {
        $tax = AccountTax::findOrFail($id);

        // Company isolation
        $user = auth()->user();
        if (!$user->is_super_admin && $tax->company_id !== $user->company_id) {
            return $this->error('Access denied: company scope mismatch', 403);
        }

        return $this->success($tax, 'Tax retrieved successfully');
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'company_id' => 'required|exists:companies,id',
            'name' => 'required|string|max:100',
            'tax_code' => 'required|string|max:50|unique:account_taxes,tax_code,' . ($request->existing_id ?? ''),
            'type' => 'required|string|in:none,percent,fixed_amount',
            'rate' => 'required|decimal:10,2',
            'category' => 'required|string|in:output,input,total,differential',
            'is_active' => 'nullable|boolean',
            'include_in_price' => 'nullable|boolean',
            'sequence' => 'nullable|integer',
            'description' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return $this->error($validator->errors()->first(), 422);
        }

        $data = $validator->validated();
        $tax = AccountTax::create($data);

        return $this->success($tax, 'Tax created successfully', 201);
    }

    public function update(Request $request, $id)
    {
        $tax = AccountTax::findOrFail($id);

        // Company isolation
        $user = auth()->user();
        if (!$user->is_super_admin && $tax->company_id !== $user->company_id) {
            return $this->error('Access denied: company scope mismatch', 403);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'sometimes|required|string|max:100',
            'tax_code' => 'sometimes|required|string|max:50|unique:account_taxes,tax_code,' . $id,
            'type' => 'sometimes|required|string|in:none,percent,fixed_amount',
            'rate' => 'sometimes|required|decimal:10,2',
            'category' => 'sometimes|required|string|in:output,input,total,differential',
            'is_active' => 'sometimes|nullable|boolean',
            'include_in_price' => 'sometimes|nullable|boolean',
            'sequence' => 'sometimes|nullable|integer',
            'description' => 'sometimes|nullable|string',
        ]);

        if ($validator->fails()) {
            return $this->error($validator->errors()->first(), 422);
        }

        $data = $validator->validated();
        $tax->fill($data)->save();

        return $this->success($tax, 'Tax updated successfully');
    }

    public function destroy($id)
    {
        $tax = AccountTax::findOrFail($id);

        // Company isolation
        $user = auth()->user();
        if (!$user->is_super_admin && $tax->company_id !== $user->company_id) {
            return $this->error('Access denied: company scope mismatch', 403);
        }

        // Check if tax is used in move lines
        $usedInLines = AccountMoveLine::where('tax_code', $tax->tax_code)->exists();
        if ($usedInLines) {
            return $this->error('Cannot delete tax that is used in journal entries', 400);
        }

        $tax->delete();

        return $this->success(null, 'Tax deleted successfully');
    }
}