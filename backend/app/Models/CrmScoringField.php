<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CrmScoringField extends Model
{
    use HasFactory;

    protected $table = 'crm_scoring_fields';
    protected $fillable = [
        'company_id', 'field_name', 'field_label', 'field_type', 'active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    public function company()
    {
        return $this->belongsTo('App\Models\Company');
    }
}