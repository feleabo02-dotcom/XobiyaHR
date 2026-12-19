# Inventory Module Replication: Warehouse Management

## Overview
Warehouse management module for organizing storage locations, managing stock levels, and tracking inventory across multiple sites. Replicated from Odoo 19 Inventory module.

## Database Schema
- **Table**: `warehouses`
- **Key Fields**: `id`, `name`, `amharic_name`, `code`, `description`, `address_line1`, `address_line2`, `city`, `state_region`, `postal_code`, `country`, `is_active`, `sequence`

**Related Tables**:
- `products` - Products stored in this warehouse (via `stocks` table)
- `inventory_adjustments` - Adjustments made at this warehouse
- `inventory_movements` - Movements from/to this warehouse

## API Endpoints

### GET /api/warehouses
List warehouses with filtering.

**Query Parameters**:
- `page` (default: 1)
- `per_page` (default: 20)
- `active` - Filter by active status only
- `search` - Search by name, code, or city

**Response**:
```json
{
  "data": [...],
  "total": 5,
  "page": 1,
  "per_page": 20
}
```

### POST /api/warehouses
Create a new warehouse.

**Required**: `name`
**Optional**: code, description, address_line1, address_line2, city, state_region, postal_code, country, is_active, sequence

### GET /api/warehouses/{id}
Get single warehouse with product stock levels.

### PUT /api/warehouses/{id}
Update warehouse information.

### DELETE /api/warehouses/{id}
Delete warehouse (blocked if warehouse has active products).

### GET /api/warehouses/{id}/with-stock
Get warehouse with all products and their current stock levels.

**Response Includes**:
- Warehouse details
- Product list with current_quantity, minimum_quantity, maximum_quantity
- Low stock indicators
- Stock status for each product

## Warehouse Operations

### Warehouse Creation
1. Define warehouse name and code
2. Set complete address information
3. Configure active status and sequence order
4. Warehouse is ready for stock assignment

### Product Assignment to Warehouse
- Products are assigned to warehouses via the `stocks` table
- Each product-warehouse combination has its own stock record
- Stock levels are independent per warehouse
- Default warehouse (ID 1) is created during setup

### Warehouse Deletion
- Blocked if warehouse has products with `is_active = true`
- Can delete warehouse with inactive products only
- Products in deleted warehouse can be reassigned to another warehouse

## Odoo 19 Parity Features
- ✅ Warehouse creation with name, code, and full address
- ✅ Warehouse sequencing for ordering
- ✅ Multi-warehouse stock tracking
- ✅ Product assignment to specific warehouses
- ✅ Stock level per warehouse visibility
- ✅ Warehouse deletion protection (prevents deletion with active products)
- ✅ Warehouse-wise stock reporting
- ✅ Address and contact information storage
- ✅ Warehouse sequence for ordering/display