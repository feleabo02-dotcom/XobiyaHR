# Inventory Module Replication: Reordering and Supplier Management

## Overview
Reordering and supplier management module for purchase orders, vendor management, and automatic reordering. Replicated from Odoo 19 Inventory module.

## Automatic Reordering

### Reorder Rules
- **Minimum Stock Trigger**: When `stock_quantity <= minimum_stock`, auto-create purchase request
- **Maximum Stock Trigger**: When `stock_quantity >= maximum_stock`, stop reordering
- **Lead Time Based**: Order quantity = daily_usage * lead_time + safety_stock
- **ABC Classification**: Different reorder points per ABC category

### Reorder Automation
1. Daily system check of all products
2. Products below minimum_stock trigger purchase request
3. Purchase request created with suggested quantity
4. Purchase officer reviews and confirms
5. Purchase order sent to supplier
6. Stock received and recorded

### Reorder Suggested Quantity
```
Suggested Qty = (Monthly Usage * Lead Time) + Safety Stock
```

Where:
- **Monthly Usage**: Average units sold/consumed per month
- **Lead Time**: Days from order to delivery
- **Safety Stock**: Buffer stock for variability

## Purchase Orders

### Purchase Order Creation
1. Review suggested purchase requests
2. Modify quantities and delivery dates
3. Send to supplier
4. Track order status
3. Receive goods and record stock

### Purchase Order Fields
- Supplier information
- Product lines with quantities
- Unit price and total cost
- Expected delivery date
- Terms and conditions
- Delivery address
- Contact person

### Purchase Order Status
- Draft
- Sent to supplier
- Partially received
- Fully received
- Cancelled
- Closed

## Supplier Management

### Supplier Information
- Name and contact details
- Address and payment terms
- Contact person
- Performance rating
- History of orders and deliveries

### Supplier Performance
- On-time delivery rate
- Quality rating (defect rates)
- Lead time accuracy
- Responsiveness
- Cost competitiveness

### Supplier Rating Calculation
```
Performance Score = (On-time % * 0.4) + (Quality % * 0.3) + (Lead Time % * 0.2) + (Responsiveness * 0.1)
```

## Odoo 19 Parity Features
- ✅ Automatic reorder point calculation
- ✅ Purchase order creation and management
- ✅ Supplier information and contact details
- ✅ Supplier performance rating
- ✅ Lead time management
- ✅ Reorder suggestions with quantities
- ✅ Purchase order status tracking
- ✅ Multiple supplier contacts
- ✅ Historical supplier performance
- ✅ Request for quotation (RFQ) support
- ✅ Purchase order line items with pricing