<?php

namespace App\Http\Controllers\Api\Accounting;

use App\Http\Controllers\Api\ApiController;
use App\Models\Journal;
use App\Models\Company;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class JournalController extends ApiController
{
    public function index(Request $request)
    {
        $query = Journal::query();

        // Company isolation
        $user = auth()->user();
        if (!$user->is_super_admin) {
            $query->where('company_id', $user->company_id);
        }

        // Filtering
        $type = $request->query('type');
        if ($type) {
            $query->where('type', $type);
        }

        $isActive = $request->query('active');
        if ($isActive !== null) {
            $query->where('is_active', $isActive);
        }

        $search = $request->query('search');
        if ($search) {
            $query->where('name', 'like', "%{$search}%")
                ->orWhere('code', 'like', "%{$search}%");
        }

        $sortBy = $request->query('sort_by', 'sequence');
        $sortDir = $request->query('sort_dir', 'asc');
        $query->orderBy($sortBy, $sortDir);

        $perPage = $request->query('per_page', 20);
        $journals = $query->paginate($perPage);

        return $this->success($journals->items(), 'Journals retrieved successfully', 200);
    }

    public function show($id)
    {
        $journal = Journal::with(['moves' => function ($q) {
            $q->latest('date');
        }])->findOrFail($id);

        // Company isolation
        $user = auth()->user();
        if (!$user->is_super_admin && $journal->company_id !== $user->company_id) {
            return $this->error('Access denied: company scope mismatch', 403);
        }

        return $this->success($journal, 'Journal retrieved successfully');
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'company_id' => 'required|exists:companies,id',
            'code' => 'required|string|max:20|unique:journals,code,' . ($request->existing_id ?? ''),
            'name' => 'required|string|max:100',
            'type' => 'required|string|in:general,sales,purchase,bank,cash,payroll',
            'currency' => 'required|string|max:3',
            'presentation_domain' => 'nullable|string',
            'is_active' => 'nullable|boolean',
            'sequence' => 'nullable|integer',
            'description' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return $this->error($validator->errors()->first(), 422);
        }

        $data = $validator->validated();
        $journal = Journal::create($data);

        return $this->success($journal, 'Journal created successfully', 201);
    }

    public function update(Request $request, $id)
    {
        $journal = Journal::findOrFail($id);

        // Company isolation
        $user = auth()->user();
        if (!$user->is_super_admin && $journal->company_id !== $user->company_id) {
            return $this->error('Access denied: company scope mismatch', 403);
        }

        $validator = Validator::make($request->all(), [
            'code' => 'sometimes|required|string|max:20|unique:journals,code,' . $id,
            'name' => 'sometimes|required|string|max:100',
            'type' => 'sometimes|required|string|in:general,sales,purchase,bank,cash,payroll',
            'currency' => 'sometimes|required|string|max:3',
            'presentation_domain' => 'nullable|string',
            'is_active' => 'nullable|boolean',
            'sequence' => 'nullable|integer',
            'description' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return $this->error($validator->errors()->first(), 422);
        }

        $data = $validator->validated();
        $journal->fill($data)->save();

        return $this->success($journal, 'Journal updated successfully');
    }

    public function destroy($id)
    {
        $journal = Journal::findOrFail($id);

        // Company isolation
        $user = auth()->user();
        if (!$user->is_super_admin && $journal->company_id !== $user->company_id) {
            return $this->error('Access denied: company scope mismatch', 403);
        }

        // Check if journal has moves
        $hasMoves = $journal->moves()->exists();
        if ($hasMoves) {
            return $this->error('Cannot delete journal that has journal entries', 400);
        }

        $journal->delete();

        return $this->success(null, 'Journal deleted successfully');
    }
}