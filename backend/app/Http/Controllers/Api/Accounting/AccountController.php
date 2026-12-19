<?php

namespace App\Http\Controllers\Api\Accounting;

use App\Http\Controllers\Api\ApiController;
use App\Models\Account;
use App\Models\Company;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AccountController extends ApiController
{
    public function index(Request $request)
    {
        $query = Account::query();

        // Company isolation
        $user = auth()->user();
        if (!$user->is_super_admin) {
            $query->where('company_id', $user->company_id);
        }

        // Filtering
        $accountType = $request->query('account_type');
        if ($accountType) {
            $query->where('account_type', $accountType);
        }

        $isActive = $request->query('active');
        if ($isActive !== null) {
            $query->where('is_active', $isActive);
        }

        $search = $request->query('search');
        if ($search) {
            $query->where('name', 'like', "%{$search}%")
                ->orWhere('code', 'like', "%{$search}%")
                ->orWhere('amharic_name', 'like', "%{$search}%");
        }

        $sortBy = $request->query('sort_by', 'sequence');
        $sortDir = $request->query('sort_dir', 'asc');
        $query->orderBy($sortBy, $sortDir);

        $perPage = $request->query('per_page', 20);
        $accounts = $query->paginate($perPage);

        return $this->success($accounts->items(), 'Accounts retrieved successfully', 200);
    }

    public function show($id)
    {
        $account = Account::with(['parent', 'children', 'moveLines' => function ($q) {
            $q->latest('sequence');
        }])->findOrFail($id);

        // Company isolation
        $user = auth()->user();
        if (!$user->is_super_admin && $account->company_id !== $user->company_id) {
            return $this->error('Access denied: company scope mismatch', 403);
        }

        return $this->success($account, 'Account retrieved successfully');
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'company_id' => 'required|exists:companies,id',
            'code' => 'required|string|max:50|unique:accounts,code,' . ($request->existing_id ?? ''),
            'name' => 'required|string|max:150',
            'account_type' => 'required|string|in:receivable,payable,expense,income,asset,liability,equity',
            'amharic_name' => 'nullable|string|max:150',
            'description' => 'nullable|string',
            'parent_code' => 'nullable|string|max:50|exists:accounts,code',
            'is_active' => 'nullable|boolean',
            'is_system' => 'nullable|boolean',
            'sequence' => 'nullable|integer',
            'currency' => 'nullable|string|max:3',
        ]);

        if ($validator->fails()) {
            return $this->error($validator->errors()->first(), 422);
        }

        $data = $validator->validated();

        // Default currency if not provided
        if (!isset($data['currency'])) {
            $data['currency'] = 'ETB';
        }

        $account = Account::create($data);

        return $this->success($account, 'Account created successfully', 201);
    }

    public function update(Request $request, $id)
    {
        $account = Account::findOrFail($id);

        // Company isolation
        $user = auth()->user();
        if (!$user->is_super_admin && $account->company_id !== $user->company_id) {
            return $this->error('Access denied: company scope mismatch', 403);
        }

        $validator = Validator::make($request->all(), [
            'code' => 'sometimes|required|string|max:50|unique:accounts,code,' . $id,
            'name' => 'sometimes|required|string|max:150',
            'account_type' => 'sometimes|required|string|in:receivable,payable,expense,income,asset,liability,equity',
            'amharic_name' => 'nullable|string|max:150',
            'description' => 'nullable|string',
            'parent_code' => 'nullable|string|max:50|exists:accounts,code',
            'is_active' => 'nullable|boolean',
            'is_system' => 'nullable|boolean',
            'sequence' => 'nullable|integer',
            'currency' => 'nullable|string|max:3',
        ]);

        if ($validator->fails()) {
            return $this->error($validator->errors()->first(), 422);
        }

        $data = $validator->validated();
        $account->fill($data)->save();

        return $this->success($account, 'Account updated successfully');
    }

    public function destroy($id)
    {
        $account = Account::findOrFail($id);

        // Company isolation
        $user = auth()->user();
        if (!$user->is_super_admin && $account->company_id !== $user->company_id) {
            return $this->error('Access denied: company scope mismatch', 403);
        }

        // Check if account has move lines
        $hasMoveLines = $account->moveLines()->exists();
        if ($hasMoveLines) {
            return $this->error('Cannot delete account that has journal entries', 400);
        }

        $account->delete();

        return $this->success(null, 'Account deleted successfully');
    }
}