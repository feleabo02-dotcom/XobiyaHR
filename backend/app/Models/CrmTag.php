<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CrmTag extends Model
{
    use HasFactory;

    protected $table = 'crm_tags';
    protected $fillable = [
        'company_id', 'name', 'color', 'active',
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
        return $this->belongsToMany(CrmLead::class, 'crm_lead_tag');
    }
}