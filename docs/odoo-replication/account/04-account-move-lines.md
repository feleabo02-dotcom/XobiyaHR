# Accounting Module Replication: Journal Entry Lines

## Overview
Journal Entry Lines module for individual debit/credit lines within journal entries. Replicated from Odoo 19 Accounting module.

## Database Schema

### Table: `account_move_line`
- **Key Fields**: `id`, `move_id`, `account_id`, `journal_id`, `name`, `debit`, `credit`, `amount_currency`, `currency_rate`, `partner_type`, `partner_id`, `analytic_account`, `tax_code`, `tax_amount`, `tax_exigible`, `sequence`, `display_type`, `created_at`, `updated_at`

**Display Types**:
- `false` - Normal line
- `view` - Account view header (non-posting)
- `awaiting_payment` - Payment awaiting confirmation

**Related Tables**:
- `account_move` - Parent journal entry
- `accounts` - Account being posted
- `account_taxes` - Applied tax
- `contacts` - Related partner/counterparty

## API Endpoints

### GET /api/account_move_line
List journal entry lines with filtering.

**Query Parameters**:
- `page` (default: 1)
- `per_page` (default: 20)
- `move_id` - Filter by journal entry
- `account_id` - Filter by account
- `tax_code` - Filter by tax code
- `partner_type` - Filter by partner type
- `display_type` - Filter by display type
- `debit_gt` - Lines with debit greater than value
- `credit_gt` - Lines with credit greater than value

**Response**:
```json
{
  "data": [...],
  "total": 1589,
  "page": 1,
  "per_page": 20
}
```

### POST /api/account_move_line
Create a new journal entry line.

**Required**: `move_id`, `account_id`, at least one of `debit` or `credit`
**Optional**: `name`, `journal_id`, `amount_currency`, `currency_rate`, `partner_type`, `partner_id`, `analytic_account`, `tax_code`, `tax_amount`, `tax_exigible`, `sequence`, `display_type`

### GET /api/account_move_line/{id}
Get a single line with associated account and move details.

### PUT /api/account_move_line/{id}
Update line fields.

### DELETE /api/account_move_line/{id}
Delete line (affects entry balance).

## Line Validation Rules

### Balance Check
Every entry must maintain balance:
- `SUM(debit) = SUM(credit)` across all lines in a move
- If using foreign currency: `SUM(debit * currency_rate) = SUM(credit * currency_rate)`

### Required Fields
- Either `debit` > 0 or `credit` > 0 (or both for offset entries)
- `account_id` must exist and be active
- `move_id` must exist and allow line addition
- `sequence` determines display order

### Partner Logic
- `partner_type = 'customer'` → `partner_id` must be valid customer
- `partner_type = 'vendor'` → `partner_id` must be valid vendor
- `partner_type = 'none'` → `partner_id` is null
- One partner type per line typically

### Tax Calculation
- `tax_code` determines applicable tax rate
- `tax_amount` calculated automatically based on `debit`/`credit` and rate
- `tax_exigible` determines if tax is included in price or added separately
- Multiple taxes can apply to single line

## Odoo 19 Parity Features
- ✅ Individual debit/credit line items
- ✅ Automatic balance validation
- ✅ Foreign currency support with currency rates
- ✅ Partner/counterparty tracking
- ✅ Analytic account allocation
- ✅ Tax code and amount calculation
- ✅ Tax exigible (included vs added) tracking
- ✅ Display type for account views and sections
- ✅ Sequence ordering for line display
- ✅ Linked to parent journal entry
- ✅ Account lookup and validation
- ✅ Audit trail of line changes
- ✅ Balance checking before entry posting
- ✅ Partner type restrictions
- ✅ Multiple tax per line support