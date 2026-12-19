<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CrmTeam extends Model
{
    use HasFactory;

    protected $table = 'crm_teams';
    protected $fillable = [
        'company_id', 'name', 'alias_name', 'use_leads', 'use_opportunities',
        'assignment_max', 'assignment_domain', 'assignment_domain_preferred',
        'assignment_optout', 'assignment_enabled', 'active',
    ];

    protected $casts = [
        'use_leads' => 'boolean',
        'use_opportunities' => 'boolean',
        'assignment_optout' => 'boolean',
        'assignment_enabled' => 'boolean',
    ];

    public function company()
    {
        return $this->belongsTo('App\Models\Company');
    }

    public function members()
    {
        return $this->hasMany(CrmTeamMember::class);
    }

    public stageTeamRelations()
    {
        return $this->hasMany(CrmStageTeam::class);
    }
}