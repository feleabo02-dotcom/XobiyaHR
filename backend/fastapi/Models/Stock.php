<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Stock extends Model
{
    use SoftDeletes;

    protected $table = 'stocks';

    protected $fillable = [
        'product_id',
        'location',
        'current_quantity',
        'minimum_quantity',
        'maximum_quantity',
        'last_stocktake',
        'notes',
    ];

    protected $casts = [
        'current_quantity' => 'integer',
        'minimum_quantity' => 'integer',
        'maximum_quantity' => 'integer',
        'last_stocktake' => 'date',
    ];

    // Relationships
    public function product() {
        return $this->belongsTo(Product::class);
    }

    // Scopes
    public function scopeLowStock($query) {
        return $query->where('current_quantity', '<=', 'minimum_quantity');
    }

    public function scopeOverStock($query) {
        return $query->where('current_quantity', '>=', 'maximum_quantity');
    }
}