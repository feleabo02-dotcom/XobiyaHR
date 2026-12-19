<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Sale extends Model
{
    use SoftDeletes;

    protected $table = 'sales';

    protected $fillable = [
        'order_number',
        'contact_id',
        'date',
        'due_date',
        'subtotal',
        'tax',
        'discount',
        'total',
        'payment_status',
        'notes',
    };

    protected $casts = [
        'date' => 'date',
        'due_date' => 'date',
        'subtotal' => 'decimal:2',
        'tax' => 'decimal:2',
        'discount' => 'decimal:2',
        'total' => 'decimal:2',
    ];

    // Relationships
    public function contact() {
        return $this->belongsTo(Contact::class);
    }

    public function items() {
        return $this->hasMany(SaleItem::class);
    }

    // Scopes
    public function scopeByDateRange($query, $startDate, $endDate) {
        return $query->whereBetween('date', [$startDate, $endDate]);
    }

    public function scopeByPaymentStatus($query, $status) {
        return $query->where('payment_status', $status);
    }
}