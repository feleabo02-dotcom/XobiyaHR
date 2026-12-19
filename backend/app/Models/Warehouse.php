<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Warehouse extends Model
{
    protected $table = 'warehouses';

    protected $fillable = [
        'name',
        'amharic_name',
        'code',
        'description',
        'address_line1',
        'address_line2',
        'city',
        'state_region',
        'postal_code',
        'country',
        'is_active',
        'sequence',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'sequence' => 'integer',
    ];

    public $timestamps = true;

    /**
     * Get the products in this warehouse.
     */
    public function products(): HasMany
    {
        return $this->hasMany(Product::class, 'warehouse_id', 'id');
    }

    /**
     * Get inventory adjustments for this warehouse.
     */
    public function adjustments(): HasMany
    {
        return $this->hasMany(InventoryAdjustment::class, 'warehouse_id');
    }

    /**
     * Get inventory movements from this warehouse.
     */
    public function outgoingMovements(): HasMany
    {
        return $this->hasMany(InventoryMovement::class, 'from_warehouse_id');
    }

    /**
     * Get inventory movements to this warehouse.
     */
    public function incomingMovements(): HasMany
    {
        return $this->hasMany(InventoryMovement::class, 'to_warehouse_id');
    }
}