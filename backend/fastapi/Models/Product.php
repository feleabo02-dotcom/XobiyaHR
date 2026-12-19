<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Product extends Model
{
    use SoftDeletes;

    protected $table = 'products';

    protected $fillable = [
        'sku',
        'name',
        'amharic_name',
        'description',
        'category_id',
        'unit_id',
        'cost_price',
        'sale_price',
        'stock_quantity',
        'minimum_stock',
        'maximum_stock',
        'track_inventory',
        'is_active',
        'barcode',
        'metadata',
    ];

    protected $casts = [
        'cost_price' => 'decimal:2',
        'sale_price' => 'decimal:2',
        'stock_quantity' => 'integer',
        'minimum_stock' => 'integer',
        'maximum_stock' => 'integer',
        'track_inventory' => 'boolean',
        'is_active' => 'boolean',
    ];

    // Relationships
    public function category() {
        return $this->belongsTo(Category::class);
    }

    public function unit() {
        return $this->belongsTo(Unit::class);
    }

    // Scopes
    public function scopeActive($query) {
        return $query->where('is_active', true);
    }

    public function scopeLowStock($query) {
        return $query->where('stock_quantity', '<=', 'minimum_stock');
    }

    public function scopeByCategory($query, $categoryId) {
        return $query->where('category_id', $categoryId);
    }

    // Accessors
    public function getTotalValueAttribute() {
        return $this->cost_price * $this->stock_quantity;
    }

    public function getDiscountedPriceAttribute($percentage = 10) {
        return $this->sale_price - ($this->sale_price * $percentage / 100);
    }
}