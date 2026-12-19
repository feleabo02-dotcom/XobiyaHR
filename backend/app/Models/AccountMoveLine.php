<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class AccountMoveLine extends Model
{
    protected $fillable = [
        'move_id',
        'account_id',
        'journal_id',
        'name',
        'debit_currency',
        'credit_currency',
        'debit',
        'credit',
        'amount_currency',
        'currency_rate',
        'partner_type',
        'partner_id',
        'analytic_account',
        'tax_code',
        'tax_amount',
        'tax_exigible',
        'sequence',
        'display_type',
    ];

    protected $casts = [
        'debit' => 'decimal',
        'credit' => 'decimal',
        'amount_currency' => 'decimal',
        'currency_rate' => 'decimal',
        'tax_amount' => 'decimal',
        'sequence' => 'integer',
        'display_type' => 'string',
    ];

    protected $hidden = [];

    public function move(): BelongsTo
    {
        return $this->belongsTo(AccountMove::class, 'move_id');
    }

    public function account(): BelongsTo
    {
        return $this->belongsTo(Account::class, 'account_id');
    }

    public function journal(): BelongsTo
    {
        return $this->belongsTo(Journal::class, 'journal_id');
    }

    public function partner(): BelongsTo
    {
        return $this->belongsTo(Contact::class, 'partner_id');
    }

    public function isDebit(): bool
    {
        return $this->debit > 0;
    }

    public function isCredit(): bool
    {
        return $this->credit > 0;
    }

    public function isBalanced(): bool
    {
        return abs($this->debit - $this->credit) < 0.01;
    }

    public function getDebitCreditAttribute(): string
    {
        if ($this->isDebit() && $this->isCredit()) {
            return 'Partially balanced';
        }
        if ($this->isDebit()) {
            return 'Debit';
        }
        if ($this->isCredit()) {
            return 'Credit';
        }
        return 'Balanced';
    }

    public function getDisplayNameAttribute(): string
    {
        if ($this->display_type) {
            return $this->display_type;
        }
        return $this->name ?? $this->account ? $this->account->name : '';
    }
}