<?php

namespace App\Http\Controllers\Api\Crm;

use App\Http\Controllers\ApiController;
use App\Models\CrmLead;
use App\Models\CrmStage;
use App\Models\CrmTeam;
use App\Models\CrmLostReason;
use App\Models\CrmRecurringPlan;
use App\Models\CrmTag;
use App\Models\CrmActivity;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;

class CrmLeadController extends ApiController
{
    public function index(Request $request)
    {
        $query = CrmLead::with(['company', 'user', 'team', 'stage', 'lostReason']);

        // Filter by company
        if ($request->has('company_id')) {
            $query->where('company_id', $request->company_id);
        }

        // Filter by type
        if ($request->has('type')) {
            $query->where('type', $request->type);
        }

        // Filter by status
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        // Filter by stage
        if ($request->has('stage_id')) {
            $query->where('stage_id', $request->stage_id);
        }

        // Search
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%$search%")
                    ->orWhere('email', 'like', "%$search%")
                    ->orWhere('phone', 'like', "%$search%");
            });
        }

        // Sort
        $sortBy = $request->get('sort_by', 'created_at');
        $sortDir = $request->get('sort_dir', 'desc');
        $query->orderBy($sortBy, $sortDir);

        // Paginate
        $perPage = $request->get('per_page', 20);
        $leads = $query->paginate($perPage);

        return $this->success($leads);
    }

    public function show(CrmLead $lead)
    {
        return $this->success($lead->load(['company', 'user', 'team', 'stage', 'lostReason', 'recurringPlan', 'tags', 'activities']));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'company_id' => 'required|exists:companies,id',
            'user_id' => 'exists:users,id',
            'team_id' => 'nullable|exists:crm_teams,id',
            'partner_id' => 'nullable|exists:res_partners,id',
            'name' => 'required|string|max:200',
            'type' => 'required|in:lead,opportunity',
            'status' => 'nullable|in:new,qualified,converted,lost',
            'stage_id' => 'nullable|exists:crm_stages,id',
            'expected_revenue' => 'nullable|numeric|min:0',
            'prorated_revenue' => 'nullable|numeric|min:0',
            'recurring_revenue' => 'nullable|numeric|min:0',
            'recurring_plan_id' => 'nullable|exists:crm_recurring_plans,id',
            'probability' => 'nullable|integer|min:0|max:100',
            'priority' => 'nullable|string',
            'source' => 'nullable|string|max:100',
            'medium' => 'nullable|string|max:100',
            'campaign' => 'nullable|string|max:100',
            'referrer' => 'nullable|string|max:255',
            'phone' => 'nullable|string|max:50',
            'email' => 'nullable|string|email|max:200',
            'phone_state' => 'nullable|in:normal,warning,invalid',
            'email_state' => 'nullable|in:normal,warning,invalid',
            'description' => 'nullable|string',
            'contact_name' => 'nullable|string|max:150',
            'function' => 'nullable|string|max:100',
            'website' => 'nullable|string|max:200',
            'lang_id' => 'nullable|string|max:50',
            'address_line1' => 'nullable|string|max:300',
            'address_line2' => 'nullable|string|max:300',
            'city' => 'nullable|string|max:100',
            'state_region' => 'nullable|string|max:100',
            'postal_code' => 'nullable|string|max:20',
            'country' => 'nullable|string|max:100',
            'day_open' => 'nullable|integer',
            'day_close' => 'nullable|integer',
            'date_open' => 'nullable|date',
            'date_closed' => 'nullable|date',
            'date_deadline' => 'nullable|date',
            'active' => 'boolean',
        ]);

        $lead = CrmLead::create($validated);

        return $this->created($lead->load(['company', 'user', 'team', 'stage', 'lostReason', 'recurringPlan', 'tags', 'activities']]);
    }

    public function update(Request $request, CrmLead $lead)
    {
        // Check ownership/permissions
        if ($lead->company_id !== auth()->user()->company_id && !auth()->user()->is_super_admin) {
            return $this->error('Unauthorized', 403);
        }

        $validated = $request->validate([
            'name' => 'sometimes|string|max:200',
            'type' => 'sometimes|in:lead,opportunity',
            'status' => 'sometimes|in:new,qualified,converted,lost',
            'stage_id' => 'sometimes|exists:crm_stages,id',
            'expected_revenue' => 'sometimes|numeric|min:0',
            'prorated_revenue' => 'sometimes|numeric|min:0',
            'recurring_revenue' => 'sometimes|numeric|min:0',
            'recurring_plan_id' => 'sometimes|exists:crm_recurring_plans,id',
            'probability' => 'sometimes|integer|min:0|max:100',
            'priority' => 'sometimes|string',
            'source' => 'sometimes|string|max:100',
            'medium' => 'sometimes|string|max:100',
            'campaign' => 'sometimes|string|max:100',
            'referrer' => 'sometimes|string|max:255',
            'phone' => 'sometimes|string|max:50',
            'email' => 'sometimes|string|email|max:200',
            'phone_state' => 'sometimes|in:normal,warning,invalid',
            'email_state' => 'sometimes|in:normal,warning,invalid',
            'description' => 'sometimes|string',
            'contact_name' => 'sometimes|string|max:150',
            'function' => 'sometimes|string|max:100',
            'website' => 'sometimes|string|max:200',
            'lang_id' => 'sometimes|string|max:50',
            'address_line1' => 'sometimes|string|max:300',
            'address_line2' => 'sometimes|string|max:300',
            'city' => 'sometimes|string|max:100',
            'state_region' => 'sometimes|string|max:100',
            'postal_code' => 'sometimes|string|max:20',
            'country' => 'sometimes|string|max:100',
            'day_open' => 'sometimes|integer',
            'day_close' => 'sometimes|integer',
            'date_open' => 'sometimes|date',
            'date_closed' => 'sometimes|date',
            'date_deadline' => 'sometimes|date',
            'active' => 'sometimes|boolean',
        ]);

        $lead->update($validated);

        return $this->success($lead->load(['company', 'user', 'team', 'stage', 'lostReason', 'recurringPlan', 'tags', 'activities']));
    }

    public function destroy(CrmLead $lead)
    {
        if ($lead->company_id !== auth()->user()->company_id && !auth()->user()->is_super_admin) {
            return $this->error('Unauthorized', 403);
        }

        $lead->delete();

        return $this->noContent();
    }

    // Convert lead to opportunity
    public function convert(Request $request, CrmLead $lead)
    {
        if ($lead->type === 'opportunity') {
            return $this->error('Lead is already an opportunity', 400);
        }

        if ($lead->probability !== 100) {
            return $this->error('Cannot convert: probability must be 100%', 400);
        }

        $validated = $request->validate([
            'partner_id' => 'nullable|exists:res_partners,id',
            'user_id' => 'nullable|exists:users,id',
            'team_id' => 'nullable|exists:crm_teams,id',
            'opportunity_name' => 'required|string|max:200',
        ]);

        // Create opportunity from lead
        $opportunity = CrmLead::create([
            'company_id' => $lead->company_id,
            'user_id' => $validated['user_id'] ?? $lead->user_id,
            'team_id' => $validated['team_id'] ?? $lead->team_id,
            'partner_id' => $validated['partner_id'] ?? $lead->partner_id,
            'name' => $validated['opportunity_name'],
            'type' => 'opportunity',
            'status' => 'qualified',
            'stage_id' => $lead->stage_id,
            'expected_revenue' => $lead->expected_revenue,
            'prorated_revenue' => $lead->prorated_revenue,
            'recurring_revenue' => $lead->recurring_revenue,
            'recurring_plan_id' => $lead->recurring_plan_id,
            'probability' => 100,
            'won_status' => 'won',
            'probability' => 100,
            'active' => true,
        ]);

        // Mark lead as converted
        $lead->status = 'converted';
        $lead->date_conversion = now();
        $lead->save();

        return $this->success($opportunity->load(['company', 'user', 'team', 'stage', 'tags']));
    }

    // Mark as won
    public function markWon(Request $request, CrmLead $lead)
    {
        if ($lead->won_status === 'won') {
            return $this->error('Lead is already won', 400);
        }

        $validated = $request->validate([
            'notes' => 'nullable|string',
        ]);

        $lead->won_status = 'won';
        $lead->probability = 100;
        $lead->date_closed = now();
        $lead->save();

        // Create activity
        CrmActivity::create([
            'company_id' => $lead->company_id,
            'lead_id' => $lead->id,
            'activity_type' => 'note',
            'summary' => 'Lead marked as won',
            'description' => $validated['notes'] ?? '',
        ]);

        return $this->success($lead->load(['company', 'user', 'stage']));
    }

    // Mark as lost
    public function markLost(Request $request, CrmLead $lead)
    {
        $validated = $request->validate([
            'lost_reason_id' => 'nullable|exists:crm_lost_reasons,id',
            'feedback' => 'nullable|string',
        ]);

        $lead->status = 'lost';
        $lead->lost_reason_id = $validated['lost_reason_id'];
        $lead->probability = 0;
        $lead->won_status = 'lost';
        $lead->save();

        // Create activity
        CrmActivity::create([
            'company_id' => $lead->company_id,
            'lead_id' => $lead->id,
            'activity_type' => 'note',
            'summary' => 'Lead marked as lost',
            'description' => $validated['feedback'] ?? '',
        ]);

        return $this->success($lead->load(['company', 'user', 'stage']));
    }

    // Restore lead
    public function restore(CrmLead $lead)
    {
        if ($lead->status !== 'lost') {
            return $this->error('Lead cannot be restored: not in lost state', 400);
        }

        $lead->status = 'new';
        $lead->lost_reason_id = null;
        $lead->probability = 0;
        $lead->won_status = 'pending';
        $lead->save();

        return $this->success($lead->load(['company', 'user', 'stage']));
    }

    // Duplicate check
    public function checkDuplicates(Request $request, CrmLead $lead = null)
    {
        $query = CrmLead::where('company_id', auth()->user()->company_id);

        if ($request->has('email')) {
            $query->where('email', $request->email);
        }
        if ($request->has('phone')) {
            $query->where('phone', $request->phone);
        }
        if ($request->has('name')) {
            $query->where('name', 'like', "%{$request->name}%");
        }

        // Exclude current lead if provided
        if ($lead) {
            $query->where('id', '!=', $lead->id);
        }

        $duplicates = $query->get();

        return $this->success(['duplicates' => $duplicates]);
    }

    // Bulk actions
    public function bulkAction(Request $request)
    {
        $validated = $request->validate([
            'lead_ids' => 'required|array',
            'action' => 'required|in:mark_won,mark_lost,restore,delete',
        ]);

        $leads = CrmLead::whereIn('id', $validated['lead_ids'])
            ->where('company_id', auth()->user()->company_id)
            ->get();

        foreach ($leads as $lead) {
            switch ($validated['action']) {
                case 'mark_won':
                    $lead->markWon();
                    break;
                case 'mark_lost':
                    $lead->markLost();
                    break;
                case 'restore':
                    $lead->restore();
                    break;
                case 'delete':
                    $lead->delete();
                    break;
            }
        }

        return $this->success(['message' => "Bulk $validated[action] completed"]);
    }
}