<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PaymentTerm extends Model
{
    protected $fillable = [
        'company_id',
        'name',
        'type',
        'days',
        'currency',
        'is_active',
        'sequence',
        'description',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'sequence' => 'integer',
        'days' => 'integer',
    ];

    protected $hidden = [];

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class, 'company_id');
    }

    public function moveLines(): HasMany
    {
        return $this->hasMany(AccountMoveLine::class, 'id'); // will need adjustment
    }

    public function isActive(): bool
    {
        return $this->is_active;
    }

    public function getDueDateAttribute(\Carbon\Carbon $date): \Carbon\Carbon
    {
        return $date->copy()->addDays($this->days);
    }
}