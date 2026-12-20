<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CrmTeamMember extends Model
{
    use HasFactory;

    protected $table = 'crm_team_members';
    protected $fillable = [
        'company_id', 'team_id', 'user_id', 'assignment_domain',
        'assignment_domain_preferred', 'assignment_optout', 'assignment_max',
        'lead_day_count', 'lead_month_count', 'active',
    ];

    protected $casts = [
        'assignment_optout' => 'boolean',
        'active' => 'boolean',
    ];

    public function team()
    {
        return $this->belongsTo(CrmTeam::class);
    }

    public function user()
    {
        return $this->belongsTo('App\Models\User');
    }
}