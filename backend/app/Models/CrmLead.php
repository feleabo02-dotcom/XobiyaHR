<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CrmLead extends Model
{
    use HasFactory;

    protected $table = 'crm_leads';
    protected $fillable = [
        'company_id', 'user_id', 'team_id', 'partner_id', 'name', 'type',
        'status', 'stage_id', 'expected_revenue', 'prorated_revenue',
        'recurring_revenue', 'recurring_plan_id', 'probability', 'automated_probability',
        'is_automated_probability', 'won_status', 'lost_reason_id', 'priority',
        'source', 'medium', 'campaign', 'referrer', 'phone', 'email',
        'phone_state', 'email_state', 'description', 'contact_name', 'function',
        'website', 'lang_id', 'address_line1', 'address_line2', 'city',
        'state_region', 'postal_code', 'country', 'day_open', 'day_close',
        'date_open', 'date_closed', 'date_conversion', 'date_deadline',
        'active',
    ];

    protected $casts = [
        'is_automated_probability' => 'boolean',
        'active' => 'boolean',
        'probability' => 'integer',
        'automated_probability' => 'integer',
    ];

    public function company()
    {
        return $this->belongsTo('App\Models\Company');
    }

    public function user()
    {
        return $this->belongsTo('App\Models\User');
    }

    public function team()
    {
        return $this->belongsTo(CrmTeam::class);
    }

    public function stage()
    {
        return $this->belongsTo(CrmStage::class);
    }

    public function partner()
    {
        return $this->belongsTo('App\Models\ResPartner', 'partner_id');
    }

    public function lostReason()
    {
        return $this->belongsTo(CrmLostReason::class, 'lost_reason_id');
    }

    public function recurringPlan()
    {
        return $this->belongsTo(CrmRecurringPlan::class, 'recurring_plan_id');
    }

    public function activities()
    {
        return $this->hasMany(CrmActivity::class);
    }

    public function tags()
    {
        return $this->belongsToMany(CrmTag::class, 'crm_lead_tag');
    }
}