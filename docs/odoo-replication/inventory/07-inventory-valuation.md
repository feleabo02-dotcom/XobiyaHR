# Inventory Module Replication: Inventory Valuation

## Overview
Inventory valuation module for calculating the monetary value of stock, tracking cost changes, and generating financial reports. Replicated from Odoo 19 Inventory module.

## Valuation Methods

### 1. Weighted Average Cost (WAC)
Cost is recalculated after each purchase receipt:
```
new_wac = (previous_total_value + new_purchase_value) / new_total_quantity
```

### 2. First-In-First-Out (FIFO)
Assumes oldest stock sold first:
- Cost of goods sold uses oldest purchase cost
- Ending inventory valued at most recent purchase costs
- Required for perishable goods

### 3. Last-In-First-Out (LIFO)
Assumes newest stock sold first:
- Cost of goods sold uses most recent purchase cost
- Ending inventory valued at oldest purchase costs
- Tax advantage in some jurisdictions

### 4. Specific Identification
- Each item tracked with its own cost
- Used for high-value items (electronics, jewelry, vehicles)
- Exact cost per item tracked throughout lifecycle

### 5. Standard Cost
- Pre-determined cost per product
- Variance tracked between standard and actual
- Used for budgeting and planning
- Variances investigated and absorbed

## Valuation Calculations

### Current Stock Value
```sql
SELECT 
  p.name,
  i.current_quantity,
  p.cost_price,
  (i.current_quantity * p.cost_price) as total_value
FROM stocks i
JOIN products p ON i.product_id = p.id
WHERE i.warehouse_id = 1
```

### Total Inventory Value by Warehouse
```sql
SELECT 
  w.name as warehouse,
 SUM(i.current_quantity * p.cost_price) as total_value
FROM stocks i
JOIN products p ON i.product_id = p.id
JOIN warehouses w ON i.warehouse_id = w.id
GROUP BY w.id, w.name
```

### Total Inventory Value by Product
```sql
SELECT 
  p.name,
 SUM(i.current_quantity * p.cost_price) as total_value,
 SUM(i.current_quantity) as total_quantity
FROM stocks i
JOIN products p ON i.product_id = p.id
GROUP BY p.id, p.name
```

### Valuation by Movement Type
```sql
SELECT 
  movement_type,
 SUM(quantity * cost_price) as total_cost,
 COUNT(*) as movement_count
FROM inventory_movements im
JOIN products p ON im.product_id = p.id
JOIN stocks s ON im.product_id = s.product_id
GROUP BY movement_type
```

## Cost Changes and Valuation Impact

### When Cost Price Changes
1. New purchase orders at new cost
2. Existing stock valued at old cost (unless WAC method)
3. Valuation update on next stock take
4. Variance recorded between standard and actual

### Cost Price Update
1. Update `p.cost_price` in product table
2. Recalculate valuation for all stock
3. Create valuation adjustment record
4. Notify purchasing and finance teams

### Valuation Variance
```
Variance = Actual Value - Standard Value
Variance % = (Variance / Standard Value) * 100
```

## Financial Reports

### Balance Sheet Inventory
- Total current inventory value
- Broken down by warehouse
- Comparison to prior period
- Aging analysis

### Profit and Loss Impact
- Cost of Goods Sold (COGS) calculation
- Gross margin analysis
- Inventory turnover ratio
- Days inventory outstanding (DIO)

### Inventory Turnover
```sql
SELECT 
  p.name,
  SUM(i.current_quantity) as avg_stock,
  COGS / avg_stock as turnover_ratio,
  365 / turnover_ratio as days_in_inventory
FROM stocks i
JOIN products p ON i.product_id = p.id
JOIN (
  SELECT product_id, SUM(quantity) as COGS
  FROM inventory_movements
  WHERE movement_type = 'sale'
  GROUP BY product_id
) m ON i.product_id = m.product_id
GROUP BY p.id, p.name
```

## Odoo 19 Parity Features
- ✅ Multiple valuation methods (WAC, FIFO, LIFO, Specific ID, Standard)
- ✅ Current stock value calculation
- ✅ Total inventory value by warehouse and product
- ✅ Valuation variance tracking (standard vs actual)
- ✅ Cost price change management
- ✅ COGS calculation for P&L
- ✅ Inventory turnover ratio
- ✅ Days inventory outstanding (DIO)
- ✅ Balance sheet integration
- ✅ Profit and loss impact analysis
- ✅ Valuation method selection per product
- ✅ Historical cost tracking