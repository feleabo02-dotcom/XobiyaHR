<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CrmActivity extends Model
{
    use HasFactory;

    protected $table = 'crm_activities';
    protected $fillable = [
        'company_id', 'lead_id', 'activity_type', 'summary', 'description',
        'status', 'scheduled_start', 'scheduled_end', 'completed_at',
        'is_all_day', 'location', 'attendees', 'reminder', 'is_private',
    ];

    protected $casts = [
        'is_all_day' => 'boolean',
        'is_private' => 'boolean',
    ];

    public function lead()
    {
        return $this->belongsTo(CrmLead::class);
    }

    public function company()
    {
        return $this->belongsTo('App\Models\Company');
    }
}