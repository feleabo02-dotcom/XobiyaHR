# Inventory Module Replication: Products Management

## Overview
Product management module for catalog management, stock tracking, and product lifecycle. Replicated from Odoo 19 Inventory module.

## Database Schema
- **Table**: `products`
- **Key Fields**: `id`, `sku`, `name`, `amharic_name`, `description`, `category_id`, `unit_id`, `cost_price`, `sale_price`, `stock_quantity`, `minimum_stock`, `maximum_stock`, `track_inventory`, `is_active`, `barcode`, `metadata`, `created_at`, `updated_at`

**Related Tables**:
- `product_categories` - Category classification
- `product_units` - Unit of measurement
- `stocks` - Inventory levels per product per warehouse

## API Endpoints

### GET /api/products
List products with filtering and pagination.

**Query Parameters**:
- `page` (default: 1)
- `per_page` (default: 20)
- `active` - Filter by active status
- `low_stock` - Show only low stock items
- `out_of_stock` - Show only out of stock items
- `search` - Search by name, SKU, or barcode
- `category_id` - Filter by category
- `warehouse_id` - Filter by warehouse stock levels

**Response**:
```json
{
  "data": [...],
  "total": 1247,
  "page": 1,
  "per_page": 20
}
```

### POST /api/products
Create a new product.

**Required**: `sku`, `name`, `sale_price`
**Optional**: amharic_name, description, category_id, unit_id, cost_price, stock_quantity, minimum_stock, maximum_stock, track_inventory, is_active, barcode, metadata

### GET /api/products/{id}
Get a single product with relations: category, unit, stock records.

### PUT /api/products/{id}
Update product fields.

### DELETE /api/products/{id}
Delete product (blocked if inventory movements exist).

### GET /api/products/{id}/stock
Get current stock level for a product.

### PUT /api/products/{id}/update-stock
Update stock quantity and record movement.

**Request Body**:
```json
{
  "quantity": 150,
  "warehouse_id": 1,
  "reason": "adjustment",
  "notes": "Stock count confirmed"
}
```

## Stock Management

### Stock Levels
Each product can have stock tracked across multiple warehouses. The default stock record is created in warehouse ID 1.

**Stock Status**:
- `is_low_stock`: `stock_quantity <= minimum_stock`
- `is_over_stock`: `stock_quantity >= maximum_stock` (if maximum_stock is set)

### Stock Adjustment
When updating stock quantity, the system:
1. Records the old and new quantity
2. Creates an `inventory_movements` record with type `adjustment`
3. Logs the change with reason and notes
4. Triggers low stock notifications if applicable

### Low Stock Alerts
- Products are marked as low stock when `stock_quantity <= minimum_stock`
- API filter: `?low_stock=true` shows only low stock items
- Dashboard KPI card shows count of low stock items

## Product Lifecycle

### Product Creation
1. Define product with SKU and names
2. Assign category and unit of measurement
3. Set cost and sale price
4. Configure inventory tracking (enable stock tracking)
5. Set minimum and maximum stock levels
6. Product is active by default

### Product Updates
- Modify pricing, names, descriptions
- Change category or unit assignment
- Adjust stock tracking settings
- Update stock levels

### Product Deletion
- Blocked if product has inventory movements
- Blocked if product has associated stock records with history
- Soft delete possible by setting `is_active = false`

## Odoo 19 Parity Features
- ✅ Product catalog with SKU and barcode support
- ✅ Multi-unit support (pcs, kg, liter, etc.)
- ✅ Category hierarchy and classification
- ✅ Cost price and sale price tracking
- ✅ Inventory tracking enable/disable per product
- ✅ Minimum and maximum stock level configuration
- ✅ Low stock auto-detection and alerting
- ✅ Stock quantity validation
- ✅ Product deletion protection (movements check)
- ✅ Stock history and adjustment tracking
- ✅ Warehouse-level stock assignment