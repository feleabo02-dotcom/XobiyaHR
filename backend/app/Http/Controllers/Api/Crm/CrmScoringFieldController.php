<?php

namespace App\Http\Controllers\Api\Crm;

use App\Http\Controllers\Api\ApiController;
use App\Models\CrmScoringField;

class CrmScoringFieldController extends ApiController
{
    public function index(Request $request)
    {
        $query = CrmScoringField::with('company');

        if ($request->has('active')) {
            $query->where('is_active', $request->active);
        }

        $query->orderBy('field_name', 'asc');

        $fields = $query->paginate($request->get('per_page', 50));

        return $this->success($fields);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'company_id' => 'required|exists:companies,id',
            'field_name' => 'required|string|max:100',
            'field_label' => 'nullable|string|max:200',
            'field_type' => 'nullable|string|max:50',
            'is_active' => 'boolean',
        ]);

        $field = CrmScoringField::create($validated);

        return $this->created($field);
    }
}