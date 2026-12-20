<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Account extends Model
{
    protected $fillable = [
        'company_id',
        'code',
        'name',
        'amharic_name',
        'description',
        'account_type',
        'parent_code',
        'is_active',
        'is_system',
        'sequence',
        'currency',
        'attributes',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'is_system' => 'boolean',
        'sequence' => 'integer',
    ];

    protected $hidden = [];

    protected $castsArray = [];

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class, 'company_id');
    }

    public function parent(): BelongsTo
    {
        return $this->belongsTo(self::class, 'parent_code', 'code');
    }

    public function children(): HasMany
    {
        return $this->hasMany(self::class, 'parent_code', 'code');
    }

    public function moveLines(): HasMany
    {
        return $this->hasMany(AccountMoveLine::class, 'account_id');
    }

    public function isAsset(): bool
    {
        return in_array($this->account_type, ['asset', 'receivable', 'payable']);
    }

    public function isIncome(): bool
    {
        return $this->account_type === 'income';
    }

    public function isExpense(): bool
    {
        return $this->account_type === 'expense';
    }

    public function isReceivable(): bool
    {
        return $this->account_type === 'receivable';
    }

    public function isPayable(): bool
    {
        return $this->account_type === 'payable';
    }

    public function getFullNameAttribute(): string
    {
        $parent = $this->parent ? ' / ' . $this->parent->name : '';
        return $this->name . $parent;
    }

    public function getPathAttribute(): array
    {
        $path = [$this->code => $this->name];
        $current = $this->parent;
        while ($current) {
            array_unshift($path, [$current->code => $current->name]);
            $current = $current->parent;
        }
        return array_merge(...array_values($path));
    }
}