# Inventory Module Replication: Stock Management

## Overview
Stock management module for tracking inventory levels, stock movements, and stock adjustments across the warehouse network. Replicated from Odoo 19 Inventory module.

## Stock Level Tracking

### Product Stock Records
Each product can have stock records across multiple warehouses. The `stocks` table tracks:

**Key Fields**:
- `product_id` - The product
- `warehouse_id` - The warehouse
- `current_quantity` - Current on-hand stock
- `minimum_quantity` - Reorder point
- `maximum_quantity` - Maximum capacity
- `last_stocktake` - Date of last physical count

### Stock Status Calculations
```php
// Low stock: at or below minimum
isLowStock(): bool = $current_quantity <= $minimum_quantity

// Over stock: at or above maximum (if maximum is set)
isOverStock(): bool = $maximum_quantity !== null && $current_quantity >= $maximum_quantity

// Normal stock: between minimum and maximum
```

### Stock Lifecycle
1. **Product Creation**: Initial stock record created (or auto-created when inventory tracking enabled)
2. **Stock Movements**: Receive, sell, adjust, transfer stock
3. **Stock Counts**: Physical inventory counts updating `current_quantity`
4. **Adjustments**: Corrections for discrepancies, losses, damages

### Stock Movements
All stock changes are tracked via `inventory_movements` table with:
- `movement_type`: transfer, adjustment, sale, purchase, return
- `quantity`: number of items moved
- `from_warehouse_id`: source warehouse (for outgoing movements)
- `to_warehouse_id`: destination warehouse (for incoming movements)
- `reference_type`: purchase_order_id, sales_order_id, etc.
- `reference_id`: the originating document ID
- `notes`: descriptive notes
- `user_id`: who made the change

## Stock Operations

### Receiving Stock
1. Create inventory movement with `movement_type: 'purchase'` or ` 'transfer'`
2. Specify `to_warehouse_id` and `quantity`
3. System updates `current_quantity` in `stocks` table
4. Movement record created for audit trail

### Issuing Stock
1. Create inventory movement with `movement_type: 'sale'` or ` 'transfer'`
2. Specify `from_warehouse_id` and `quantity`
3. System decrements `current_quantity`
4. Movement record created for audit trail

### Stock Adjustment
1. Update `current_quantity` directly
2. System creates `inventory_adjustment` record
3. System creates `inventory_movement` with type `adjustment`
4. Records old and new quantities, reason, and notes

### Stock Transfer Between Warehouses
1. Create outgoing movement from source warehouse (decrement)
2. Create incoming movement to destination warehouse (increment)
3. Both movements linked with same reference_id
4. Stock levels updated at both locations

## Stock Reports

### Stock Valuation
```sql
SELECT 
  p.name,
  i.current_quantity,
  i.current_quantity * p.cost_price as valued_quantity
FROM stocks i
JOIN products p ON i.product_id = p.id
WHERE i.warehouse_id = 1
```

### Stock Movement Summary
```sql
SELECT 
  movement_type,
  COUNT(*) as count,
  SUM(ABS(quantity)) as total_quantity
FROM inventory_movements
GROUP BY movement_type
```

### Low Stock Report
```sql
SELECT 
  p.name,
  w.name as warehouse,
  i.current_quantity,
  i.minimum_quantity,
  (i.minimum_quantity - i.current_quantity) as shortfall
FROM stocks i
JOIN products p ON i.product_id = p.id
JOIN warehouses w ON i.warehouse_id = w.id
WHERE i.current_quantity <= i.minimum_quantity
```

## Odoo 19 Parity Features
- ✅ Multi-warehouse stock tracking
- ✅ Minimum/maximum stock level configuration
- ✅ Low stock auto-detection and reporting
- ✅ Stock valuation by warehouse and product
- ✅ Stock movement history and audit trail
- ✅ Stock adjustment with reason codes
- ✅ Stock transfer between warehouses
- ✅ Stock movement type categorization (receipt, issue, adjustment, transfer)
- ✅ Stock valuation using cost price
- ✅ Low stock alerts and notifications
- ✅ Stock take/physical count recording