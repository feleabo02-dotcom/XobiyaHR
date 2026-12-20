<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CrmStageTeam extends Model
{
    use HasFactory;

    protected $table = 'crm_stage_team';
    protected $fillable = [
        'stage_id', 'team_id',
    ];

    public function stage()
    {
        return $this->belongsTo(CrmStage::class);
    }

    public function team()
    {
        return $this->belongsTo(CrmTeam::class);
    }
}