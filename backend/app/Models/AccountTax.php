<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AccountTax extends Model
{
    protected $fillable = [
        'company_id',
        'name',
        'tax_code',
        'type',
        'rate',
        'category',
        'is_active',
        'include_in_price',
        'sequence',
        'description',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'include_in_price' => 'boolean',
        'sequence' => 'integer',
        'rate' => 'decimal',
    ];

    protected $hidden = [];

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class, 'company_id');
    }

    public function moveLines(): HasMany
    {
        return $this->hasMany(AccountMoveLine::class, 'tax_code');
    }

    public function isActive(): bool
    {
        return $this->is_active;
    }

    public function isOutputTax(): bool
    {
        return $this->category === 'output' || $this->type === 'output';
    }

    public function isInputTax(): bool
    {
        return $this->category === 'input' || $this->type === 'input';
    }

    public function getRatePercentAttribute(): string
    {
        return $this->rate . '%';
    }
}