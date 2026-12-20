<?php

namespace App\Http\Controllers\Api\Crm;

use App\Http\Controllers\Api\ApiController;
use App\Models\CrmTeam;

class CrmTeamController extends ApiController
{
    public function index(Request $request)
    {
        $query = CrmTeam::with('company', 'memberRelations');

        if ($request->has('company_id')) {
            $query->where('company_id', $request->company_id);
        }

        if ($request->has('use_leads')) {
            $query->where('use_leads', $request->use_leads);
        }

        if ($request->has('use_opportunities')) {
            $query->where('use_opportunities', $request->use_opportunities);
        }

        $query->orderBy('name', 'asc');

        $teams = $query->paginate($request->get('per_page', 50));

        return $this->success($teams);
    }

    public function show(CrmTeam $team)
    {
        return $this->success($team->load('members', 'stageTeamRelations'));
    }
}