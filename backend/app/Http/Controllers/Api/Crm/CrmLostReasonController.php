<?php

namespace App\Http\Controllers\Api\Crm;

use App\Http\Controllers\Api\ApiController;
use App\Models\CrmLostReason;

class CrmLostReasonController extends ApiController
{
    public function index(Request $request)
    {
        $query = CrmLostReason::with('company');

        if ($request->has('active')) {
            $query->where('active', $request->active);
        }

        $query->orderBy('name', 'asc');

        $reasons = $query->paginate($request->get('per_page', 50));

        return $this->success($reasons);
    }

    public function show(CrmLostReason $reason)
    {
        return $this->success($reason->load('leads'));
    }
}