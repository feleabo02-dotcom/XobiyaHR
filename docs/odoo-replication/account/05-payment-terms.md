# Accounting Module Replication: Payment Terms

## Overview
Payment Terms module for managing payment due dates, conditions, and supplier/customer payment agreements. Replicated from Odoo 19 Accounting module.

## Database Schema

### Table: `payment_terms`
- **Key Fields**: `id`, `company_id`, `name`, `type`, `days`, `currency`, `is_active`, `sequence`, `description`, `created_at`, `updated_at`

**Term Types**:
- `net` - Net period (e.g., Net 30)
- `end_month` - End of month following invoice
- `end_quarter` - End of quarter following invoice

**Related Tables**:
- `payment_term_line` - Individual payment term conditions (future enhancement)
- `account_move_line` - Lines with payment term application
- `account_move` - Entries using these terms

## API Endpoints

### GET /api/payment_terms
List payment terms with filtering.

**Query Parameters**:
- `page` (default: 1)
- `per_page` (default: 20)
- `type` - Filter by term type
- `active` - Filter by active status
- `currency` - Filter by currency

**Response**:
```json
{
  "data": [...],
  "total": 8,
  "page": 1,
  "per_page": 20
}
```

### POST /api/payment_terms
Create a new payment term.

**Required**: `name`, `type`, `currency`
**Optional**: `days`, `is_active`, `sequence`, `description`

### GET /api/payment_terms/{id}
Get a single payment term with due date calculation.

### PUT /api/payment_terms/{id}
Update payment term information.

### DELETE /api/payment_terms/{id}
Delete payment term (blocked if term is used in transactions).

## Due Date Calculation

### Net Period Terms
```php
// Net 30: due 30 days from invoice date
$dueDate = $invoiceDate->copy()->addDays(30);
```

### End of Month Terms
```php
// End of month: due last day of month following invoice
$dueDate = (clone $invoiceDate)->modify('last day of this month')->modify('+1 month');
```

### Example Calculations
- Invoice date: January 15, 2024
- Net 30 terms → Due: February 14, 2024
- End of month terms → Due: January 31, 2024 → February 29, 2024 (leap year)
- End of quarter terms → Due: March 31, 2024

## Payment Term Workflow

### Applying Terms to Invoices
1. Select payment term when creating invoice/entry
2. System calculates due date based on term type and days
3. Track payment status by due date
4. Send payment reminders before due date
5. Mark as paid after receipt

### Payment Reminders
- Automatic reminder generation based on days before due
- Configurable reminder intervals (3 days, 7 days, 15 days before)
- Email/SMS notification support
- Reminder history tracking

### Overdue Tracking
- Days overdue calculation: `current_date - due_date`
- Aging reports by overdue period (0-30, 31-60, 61-90, 90+ days)
- Priority marking based on aging
- Collection action triggering

## Odoo 19 Parity Features
- ✅ Term types: net, end_month, end_quarter
- ✅ Custom day counts per term
- ✅ Currency assignment per term
- ✅ Active/inactive status control
- ✅ Sequence ordering for term listing
- ✅ Due date automatic calculation
- ✅ Reminder generation support
- ✅ Overdue aging tracking
- ✅ Company-level isolation
- ✅ Integration with invoice/entry creation
- ✅ Partner-specific term application
- ✅ Historical term tracking