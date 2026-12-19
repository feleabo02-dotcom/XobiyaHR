<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Invoice extends Model
{
    use SoftDeletes;

    protected $table = 'invoices';

    protected $fillable = [
        'invoice_number',
        'contact_id',
        'date',
        'due_date',
        'subtotal',
        'tax',
        'discount',
        'total',
        'payment_status',
        'payment_date',
        'notes',
    ];

    protected $casts = [
        'date' => 'date',
        'due_date' => 'date',
        'payment_date' => 'date',
        'subtotal' => 'decimal:2',
        'tax' => 'decimal:2',
        'discount' => 'decimal:2',
        'total' => 'decimal:2',
    ];

    // Relationships
    public function contact() {
        return $this->belongsTo(Contact::class);
    }

    public function lineItems() {
        return $this->hasMany(InvoiceLineItem::class);
    }

    // Scopes
    public function scopeByStatus($query, $status) {
        return $query->where('payment_status', $status);
    }

    public function scopeOverDue($query) {
        return $query->where('due_date', '<', now())
                    ->where('payment_status', '!=', 'paid');
    }
}