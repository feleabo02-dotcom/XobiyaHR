<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Journal extends Model
{
    protected $fillable = [
        'company_id',
        'code',
        'name',
        'type',
        'currency',
        'presentation_domain',
        'is_active',
        'sequence',
        'description',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'sequence' => 'integer',
    ];

    protected $hidden = [];

    public function company(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Company::class, 'company_id');
    }

    public function moveLines(): HasMany
    {
        return $this->hasMany(AccountMoveLine::class, 'journal_id');
    }

    public function moves(): HasMany
    {
        return $this->hasMany(AccountMove::class, 'journal_id');
    }

    public function isActive(): bool
    {
        return $this->is_active;
    }

    public function getFullNameAttribute(): string
    {
        return "{$this->code}: {$this->name}";
    }
}