<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Inventory extends Model
{
    protected $table = 'stocks';

    protected $fillable = [
        'product_id',
        'warehouse_id',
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

    public $timestamps = true;

    /**
     * The product for this inventory record.
     */
    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class, 'product_id');
    }

    /**
     * The warehouse for this inventory record.
     */
    public function warehouse(): BelongsTo
    {
        return $this->belongsTo(Warehouse::class, 'warehouse_id');
    }

    /**
     * Check if stock is at or below minimum.
     */
    public function isLowStock(): bool
    {
        return $this->current_quantity <= $this->minimum_quantity;
    }

    /**
     * Check if stock is at or above maximum.
     */
    public function isOverStock(): bool
    {
        return $this->maximum_quantity !== null && $this->current_quantity >= $this->maximum_quantity;
    }

    /**
     * Calculate quantity change.
     */
    public function diff(int $newQuantity): int
    {
        return $newQuantity - $this->current_quantity;
    }

    /**
     * Update quantity and record the change.
     */
    public function updateQuantity(int $newQuantity, string $reason = 'adjustment', string $notes = null, int $userId = null): bool
    {
        $oldQuantity = $this->current_quantity;
        $this->current_quantity = $newQuantity;
        $this->save();

        // Record the movement
        if ($userId !== null) {
            InventoryMovement::create([
                'product_id' => $this->product_id,
                'from_warehouse_id' => $this->warehouse_id,
                'to_warehouse_id' => $this->warehouse_id,
                'quantity' => $this->diff($newQuantity),
                'movement_type' => 'adjustment',
                'reference_type' => 'inventory_adjustment',
                'reference_id' => null,
                'notes' => $notes,
                'user_id' => $userId,
            ]);
        }

        return true;
    }
}