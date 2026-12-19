<?php

namespace App\Http\Controllers\Api\Crm;

use App\Http\Controllers\Api\ApiController;
use App\Models\CrmRecurringPlan;

class CrmRecurringPlanController extends ApiController
{
    public function index(Request $request)
    {
        $query = CrmRecurringPlan::with('company');

        if ($request->has('active')) {
            $query->where('active', $request->active);
        }

        $query->orderBy('sequence', 'asc');
        $query->orderBy('name', 'asc');

        $plans = $query->paginate($request->get('per_page', 50));

        return $this->success($plans);
    }

    public function show(CrmRecurringPlan $plan)
    {
        return $this->success($plan);
    }
}