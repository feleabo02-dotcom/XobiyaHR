# Inventory Module Replication: Stock Movements

## Overview
Stock movements module tracking all inventory changes, transfers, and transactions across the warehouse network. Replicated from Odoo 19 Inventory module.

## Movement Types

### 1. Purchase Receipt
- Incoming stock from supplier
- `movement_type: 'purchase'`
- Increases `current_quantity` in `stocks` table
- Linked to purchase order ID
- Records supplier, expected vs. received quantities

### 2. Sales Issue
- Outgoing stock to customer
- `movement_type: 'sale'`
- Decreases `current_quantity` in `stocks` table
- Linked to sales order ID
- Records customer, delivery details

### 3. Stock Adjustment
- Correction of stock discrepancies
- `movement_type: 'adjustment'`
- Can increase or decrease `current_quantity`
- Requires reason and notes
- Used for: damage, theft, loss, found items, counting errors

### 4. Transfer
- Stock movement between warehouses
- `movement_type: 'transfer'`
- Two records created: outgoing and incoming
- One decrements source, other increments destination
- Linked between both movement records via `reference_id`

### 5. Return
- Customer return of goods
- `movement_type: 'return'`
- Can be back to inventory or to supplier
- Increases or decreases stock depending on condition
- Linked to return/refund order

### 6. Production Issue
- Stock used in production
- `movement_type: 'production'`
- Decrements raw material stock
- Linked to production order
- Consumes BOM (Bill of Materials) components

## Movement Record Structure

### Core Fields
- `id`: Unique identifier
- `product_id`: The product affected
- `quantity`: Number of items (positive or negative)
- `movement_type`: Type of movement (see above)
- `movement_date`: Automatic timestamp
- `notes`: Descriptive notes
- `user_id`: Who performed the movement

### Warehouse Fields (for transfers)
- `from_warehouse_id`: Source warehouse (null for receipts)
- `to_warehouse_id`: Destination warehouse (null for issues/sales)
- `to_warehouse_id`: null for receipts from supplier

### Reference Fields
- `reference_type`: Type of originating document (purchase_order_id, sales_order_id, production_order_id, return_id)
- `reference_id`: ID of the originating document
- `reference_id` links movement to business document

## Movement Workflow

### Creating a Movement
1. Select product and quantity
2. Choose movement type
3. Select warehouse(s) involved
4. Add reference (order ID, etc.)
5. Add notes (reason, details)
6. System validates and records movement
7. Stock levels updated automatically
8. Movement record saved for audit

### Movement Validation Rules
- Quantity must be non-zero
- Product must exist and be active
- Warehouse must exist and be active
- For sales: sufficient stock must exist
- For transfers: both warehouses must exist
- Reference must match document format

### Movement Reversal
1. Create reversing movement with negated quantity
2. Original movement marked as reversed (if needed)
3. Stock levels restored to original
4. Audit trail maintains both original and reversing movements

## Odoo 19 Parity Features
- ✅ Five movement types: purchase, sale, adjustment, transfer, return
- ✅ Automatic stock level updates
- ✅ Linked to business documents (orders, returns)
- ✅ User attribution for all movements
- ✅ Notes and reason tracking
- ✅ Transfer movements with dual records
- ✅ Adjustment movements with reason codes
- ✅ Movement reversal and audit capability
- ✅ Stock level validation before operations
- ✅ Movement history and search
- ✅ Integration with orders (purchase/sales/production)