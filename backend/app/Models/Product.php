<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Product extends Model
{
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

    protected $guarded = [];

    public $timestamps = true;

    /**
     * The category the product belongs to.
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(ProductCategory::class, 'category_id');
    }

    /**
     * The unit of measurement for the product.
     */
    public function unit(): BelongsTo
    {
        return $this->belongsTo(ProductUnit::class, 'unit_id');
    }

    /**
     * The warehouse stock records for this product.
     */
    public function stockRecords(): HasMany
    {
        return $this->hasMany(Inventory::class, 'product_id');
    }

    /**
     * Get low stock alerts for this product.
     */
    public function scopeLowStock($query)
    {
        return $query->where('stock_quantity', '<=', 'minimum_stock')
            ->where('is_active', true);
    }

    /**
     * Check if product is below minimum stock.
     */
    public function isLowStock(): bool
    {
        return $this->stock_quantity <= $this->minimum_stock;
    }

    /**
     * Check if product is above maximum stock.
     */
    public function isOverStock(): bool
    {
        return $maximum_stock !== null && $this->stock_quantity >= $maximum_stock;
    }
}