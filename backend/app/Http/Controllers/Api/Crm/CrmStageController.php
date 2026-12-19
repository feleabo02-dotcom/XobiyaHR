<?php

namespace App\Http\Controllers\Api\Crm;

use App\Http\Controllers\Api\ApiController;
use App\Models\CrmStage;

class CrmStageController extends ApiController
{
    public function index(Request $request)
    {
        $query = CrmStage::with('company');

        if ($request->has('company_id')) {
            $query->where('company_id', $request->company_id);
        }

        if ($request->has('is_won')) {
            $query->where('is_won', $request->is_won);
        }

        if ($request->has('active')) {
            $query->where('active', $request->active);
        }

        $query->orderBy('sequence', 'asc');
        $query->orderBy('name', 'asc');

        $stages = $query->paginate($request->get('per_page', 50));

        return $this->success($stages);
    }

    public function show(CrmStage $stage)
    {
        return $this->success($stage->load('teamRelations'));
    }
}