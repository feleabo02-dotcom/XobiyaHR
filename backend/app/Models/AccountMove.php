<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class AccountMove extends Model
{
    protected $fillable = [
        'company_id',
        'journal_id',
        'name',
        'ref',
        'date',
        'amount_total',
        'amount_residual',
        'state',
        'move_type',
    ];

    protected $casts = [
        'amount_total' => 'decimal',
        'amount_residual' => 'decimal',
        'date' => 'date',
    ];

    protected $hidden = [];

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class, 'company_id');
    }

    public function journal(): BelongsTo
    {
        return $this->belongsTo(Journal::class, 'journal_id');
    }

    public function lines(): HasMany
    {
        return $this->hasMany(AccountMoveLine::class, 'move_id');
    }

    public function isPosted(): bool
    {
        return $this->state === 'posted';
    }

    public function isDraft(): bool
    {
        return $this->state === 'draft';
    }

    public function isCancelled(): bool
    {
        return $this->state === 'cancelled';
    }

    public function getDateAttribute($value)
    {
        return \Carbon\Carbon::parse($value)->format('Y-m-d');
    }

    public function setDateAttribute($value)
    {
        $this->attributes['date'] = \Carbon\Carbon::parse($value)->format('Y-m-d');
    }
}