<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CrmLostReason extends Model
{
    use HasFactory;

    protected $table = 'crm_lost_reasons';
    protected $fillable = [
        'company_id', 'name', 'code', 'leads_count', 'active',
    ];

    protected $casts = [
        'active' => 'boolean',
    ];

    public function company()
    {
        return $this->belongsTo('App\Models\Company');
    }

    public function leads()
    {
        return $this->hasMany(CrmLead::class, 'lost_reason_id');
    }
}