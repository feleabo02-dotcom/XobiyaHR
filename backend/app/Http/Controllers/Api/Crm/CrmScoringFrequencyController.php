<?php

namespace App\Http\Controllers\Api\Crm;

use App\Http\Controllers\Api\ApiController;
use App\Models\CrmScoringFrequency;

class CrmScoringFrequencyController extends ApiController
{
    public function index(Request $request)
    {
        $query = CrmScoringFrequency::with(['company', 'team']);

        if ($request->has('company_id')) {
            $query->where('company_id', $request->company_id);
        }

        if ($request->has('variable')) {
            $query->where('variable', $request->variable);
        }

        if ($request->has('active')) {
            $query->where('active', $request->active);
        }

        $query->orderBy('variable', 'asc');
        $query->orderBy('value', 'asc');

        $frequencies = $query->paginate($request->get('per_page', 50));

        return $this->success($frequencies);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'company_id' => 'required|exists:companies,id',
            'variable' => 'required|string|max:100',
            'value' => 'required|string|max:200',
            'team_id' => 'nullable|exists:crm_teams,id',
            'won_count' => 'nullable|numeric|default:0',
            'lost_count' => 'nullable|numeric|default:0',
            'total_count' => 'nullable|integer|default:0',
            'frequency' => 'nullable|numeric|default:0.1',
            'active' => 'boolean',
        ]);

        $frequency = CrmScoringFrequency::create($validated);

        return $this->created($frequency);
    }
}