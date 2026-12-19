<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CrmScoringFrequency extends Model
{
    use HasFactory;

    protected $table = 'crm_scoring_frequencies';
    protected $fillable = [
        'company_id', 'team_id', 'variable', 'value', 'won_count',
        'lost_count', 'total_count', 'frequency', 'active',
    ];

    protected $casts = [
        'won_count' => 'decimal',
        'lost_count' => 'decimal',
        'total_count' => 'integer',
        'frequency' => 'decimal',
        'active' => 'boolean',
    ];

    public function company()
    {
        return $this->belongsTo('App\Models\Company');
    }

    public function team()
    {
        return $this->belongsTo(CrmTeam::class);
    }
}