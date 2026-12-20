<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CurrencyRate extends Model
{
    protected $fillable = [
        'company_id',
        'currency_from',
        'currency_to',
        'rate',
        'rate_date',
        'is_official',
    ];

    protected $casts = [
        'rate' => 'decimal',
        'is_official' => 'boolean',
        'rate_date' => 'date',
    ];

    protected $hidden = [];

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class, 'company_id');
    }

    public function isOfficial(): bool
    {
        return $this->is_official;
    }

    public function getInverseRateAttribute(): float
    {
        return 1 / $this->rate;
    }

    public function getRateChangeAttribute(CurrencyRate $previous): float
    {
        if (!$previous) {
            return 0;
        }
        return ($this->rate - $previous->rate) / $previous->rate * 100;
    }
}