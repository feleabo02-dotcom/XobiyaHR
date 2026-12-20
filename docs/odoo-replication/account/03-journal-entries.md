# Accounting Module Replication: Journal Entries

## Overview
Journal Entries module for recording financial transactions with debit/credit entries. Replicated from Odoo 19 Accounting module.

## Database Schema

### Table: `account_move`
- **Key Fields**: `id`, `company_id`, `journal_id`, `name`, `ref`, `date`, `amount_total`, `amount_residual`, `state`, `move_type`, `created_at`, `updated_at`

**Move Types**:
- `entry` - Standard journal entry
- `transfer` - Transfer between accounts
- `payment` - Payment transaction
- `receipt` - Receipt transaction
- `adjustment` - Adjustment entry

**Related Tables**:
- `account_move_line` - Individual debit/credit lines
- `journals` - Associated journal
- `accounts` - Accounts affected

## API Endpoints

### GET /api/account_move
List journal entries with filtering and pagination.

**Query Parameters**:
- `page` (default: 1)
- `per_page` (default: 20)
- `journal_id` - Filter by journal
- `date_from` - Start date filter
- `date_to` - End date filter
- `state` - Filter by state (draft, posted, cancelled)
- `move_type` - Filter by move type
- `search` - Search by reference or name

**Response**:
```json
{
  "data": [...],
  "total": 247,
  "page": 1,
  "per_page": 20
}
```

### POST /api/account_move
Create a new journal entry header.

**Required**: `journal_id`, `name`, `date`, `move_type`
**Optional**: `ref`, `amount_total`, `state` (default: draft)

### GET /api/account_move/{id}
Get a single journal entry with all associated lines.

### PUT /api/account_move/{id}
Update journal entry (mainly state changes to post/cancel).

### DELETE /api/account_move/{id}
Delete journal entry (blocked if posted).

## Entry Line Structure

### Account Move Line Fields
- `account_id` - The account being posted to
- `debit` - Debit amount (default: 0)
- `credit` - Credit amount (default: 0)
- `amount_currency` - Foreign currency amount
- `currency_rate` - Exchange rate
- `partner_type` - customer/vendor/none
- `partner_id` - Related contact
- `tax_code` - Applied tax
- `tax_amount` - Tax amount
- `sequence` - Line display order

### Double-Entry Requirement
Every journal entry must have balanced debits and credits:
```sql
SELECT move_id, 
       SUM(debit) as total_debit, 
       SUM(credit) as total_credit
FROM account_move_line 
GROUP BY move_id 
HAVING ABS(SUM(debit) - SUM(credit)) > 0.01;
```

## Entry Posting Workflow

### Draft Mode
- Entries created in draft state
- Can add/modify lines
- Can delete lines
- Not included in reports
- Can be deleted freely

### Posting
- Trigger validation:
  - Total debits = Total credits
  - All required fields present
  - Account exists and is active
  - Company isolation check
- Change state from `draft` to `posted`
- Entry becomes immutable
- Included in reports and financial statements

### Cancellation
- Can cancel posted entries
- Creates reversing entry or marks as cancelled
- Maintains audit trail
- State changes to `cancelled`

## Odoo 19 Parity Features
- ✅ Double-entry bookkeeping (debits = credits)
- ✅ Move types: entry, transfer, payment, receipt, adjustment
- ✅ Journal association per entry
- ✅ Date-based entry recording
- ✅ Reference numbers for external tracking
- ✅ Residual amount tracking (for partial payments)
- ✅ State workflow: draft → posted → cancelled
- ✅ Entry line validation on posting
- ✅ Associated account and tax tracking
- ✅ Company-level isolation
- ✅ Full audit trail
- ✅ Integration with financial reports
- ✅ Payment and receipt entry types