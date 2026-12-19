<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Report extends Model
{
    protected $table = 'reports';

    protected $fillable = [
        'name',
        'type',
        'parameters',
        'file_path',
        'generated_at',
    ];

    protected $casts = [
        'parameters' => 'json',
        'generated_at' => 'datetime',
    ];

    // Scopes
    public function scopeSalesReport($query, $startDate, $endDate) {
        return $query->where('type', 'sales')
                    ->whereBetween('generated_at', [$startDate, $endDate]);
    }

    public function scopePurchaseReport($query, $startDate, $endDate) {
        return $query->where('type', 'purchases')
                    ->whereBetween('generated_at', [$startDate, $endDate]);
    }

    public function scopeInvoiceReport($query, $startDate, $endDate) {
        return $query->where('type', 'invoices')
                    ->whereBetween('generated_at', [$startDate, $endDate]);
    }
}