<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CrmStage extends Model
{
    use HasFactory;

    protected $table = 'crm_stages';
    protected $fillable = [
        'company_id', 'name', 'sequence', 'is_won', 'active',
    ];

    protected $casts = [
        'is_won' => 'boolean',
        'active' => 'boolean',
    ];

    public function company()
    {
        return $this->belongsTo('App\Models\Company');
    }

    public function teamRelations()
    {
        return $this->hasMany(CrmStageTeam::class);
    }
}