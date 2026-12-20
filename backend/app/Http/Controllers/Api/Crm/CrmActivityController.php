<?php

namespace App\Http\Controllers\Api\Crm;

use App\Http\Controllers\Api\ApiController;
use App\Models\CrmActivity;

class CrmActivityController extends ApiController
{
    public function index(Request $request)
    {
        $query = CrmActivity::with(['lead.company', 'lead.user']);

        if ($request->has('lead_id')) {
            $query->where('lead_id', $request->lead_id);
        }

        if ($request->has('activity_type')) {
            $query->where('activity_type', $request->activity_type);
        }

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        $query->orderBy('scheduled_start', 'desc');

        $activities = $query->paginate($request->get('per_page', 50));

        return $this->success($activities);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'lead_id' => 'required|exists:crm_leads,id',
            'activity_type' => 'required|string|max:50',
            'summary' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'nullable|in:planned,completed,cancelled',
            'scheduled_start' => 'required|date',
            'scheduled_end' => 'nullable|date',
            'location' => 'nullable|string|max:255',
            'attendees' => 'nullable|string|max:500',
            'reminder' => 'nullable|string|max:50',
            'is_private' => 'boolean',
        ]);

        $activity = CrmActivity::create($validated);

        return $this->created($activity->load(['lead.company', 'lead.user']));
    }
}