<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CrmRecurringPlan extends Model
{
    use HasFactory;

    protected $table = 'crm_recurring_plans';
    protected $fillable = [
        'company_id', 'name', 'number_of_months', 'active', 'sequence',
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
        return $this->hasMany(CrmLead::class, 'recurring_plan_id');
    }
}