# Accounting Module Replication: Bank Reconciliation

## Overview
Bank Reconciliation module for matching bank statements with internal records. Replicated from Odoo 19 Accounting module.

## Database Schema

### Table: `bank_statement`
- **Key Fields**: `id`, `company_id`, `journal_id`, `name`, `date`, `balance_start`, `balance_end`, `balance_diff`, `state`, `file_name`, `line_count`, `imported_at`, `created_at`, `updated_at`

**Statement States**:
- `draft` - Being imported/edited
- `validated` - Ready for reconciliation
- `reconciled` - Fully reconciled
- `exception` - Has unresolved differences

**Related Tables**:
- `bank_line` - Individual bank statement lines
- `account_move` - Matched journal entries
- `account_move_line` - Matched move lines

### Table: `bank_line`
- **Key Fields**: `id`, `bank_statement_id`, `date`, `amount`, `label`, `ref`, `matched`, `move_line_id`, `matched_move_line_id`, `create_line`, `amount_currency`, `currency_rate`, `create_date`, `matched_date`, `matched_move_line_date`, `matched_payment_id`, `matched_payment_term_id`, `matched_partial_amount`, `matched_partial_number`, `matched_partial_percentage`, `matched_partial_reason`, `matched_partial_type`, `matched_outstanding_invoice_id`, `matched_outstanding_invoice_residual`, `matched_outstanding_invoice_residual_percent`, `matched_outstanding_invoice_residual_date`, `matched_outstanding_invoice_residual_currency`, `matched_outstanding_invoice_residual_currency_rate`, `matched_outstanding_invoice_residual_date2`, `matched_outstanding_invoice_residual_currency2`, `matched_outstanding_invoice_residual_currency_rate2`, `matched_outstanding_invoice_residual_date3`, `matched_outstanding_invoice_residual_currency3`, `matched_outstanding_invoice_residual_currency_rate3`, `matched_outstanding_invoice_id`, `matched_outstanding_invoice_residual`, `matched_outstanding_invoice_residual_percent`, `matched_outstanding_invoice_residual_date`, `matched_outstanding_invoice_residual_currency`, `matched_outstanding_invoice_residual_currency_rate`, `matched_outstanding_invoice_id2`, `matched_outstanding_invoice_residual2`, `matched_outstanding_invoice_residual_percent2`, `matched_outstanding_invoice_residual_date2`, `matched_outstanding_invoice_residual_currency2`, `matched_outstanding_invoice_residual_currency_rate2`, `matched_outstanding_invoice_id3`, `matched_outstanding_invoice_residual3`, `matched_outstanding_invoice_residual_percent3`, `matched_outstanding_invoice_residual_date3`, `matched_outstanding_invoice_residual_currency3`, `matched_outstanding_invoice_residual_currency_rate3`, `create_uid`, `create_date`, `write_uid`, `write_date`

**Related Tables**:
- `account_move_line` - Matched internal move line
- `account_move` - Matched journal entry
- `bank_statement` - Parent statement

## API Endpoints

### GET /api/bank_statement
List bank statements with filtering.

**Query Parameters**:
- `page` (default: 1)
- `per_page` (default: 20)
- `state` - Filter by statement state
- `journal_id` - Filter by journal
- `date_from` - Start date filter
- `date_to` - End date filter

**Response**:
```json
{
  "data": [...],
  "total": 42,
  "page": 1,
  "per_page": 20
}
```

### POST /api/bank_statement
Import a new bank statement.

**Required**: `journal_id`, `name`, `date`, `balance_start`, `balance_end`
**Optional**: `file_name`, `line_count`, `state` (default: draft)

### GET /api/bank_statement/{id}
Get a single statement with lines and reconciliation status.

### PUT /api/bank_statement/{id}
Update statement information.

### DELETE /api/bank_statement/{id}
Delete statement (blocked if statement has reconciled lines).

### GET /api/bank_statement/{id}/lines
Get statement lines with reconciliation status.

### PUT /api/bank_statement/{id}/lines
Update reconciliation status of lines.

## Reconciliation Process

### Matching Rules
1. **Exact Amount Match**: Amount in statement = amount in move line
2. **Partial Match**: Statement line covers partial of move line
3. **Double Match**: Two statement lines cover full move line
4. **No Match**: Line remains outstanding

### Reconciliation Steps
1. Import bank statement file (CSV, XML, OFX, etc.)
2. System parses lines and matches against existing move lines
3. Review suggested matches
4. Manually match unmatched lines
5. Mark outstanding items
6. Validate balance difference
7. Confirm reconciliation
8. Change state to `reconciled`

### Outstanding Items
- Unmatched statement lines
- Unposted internal move lines
- Partial matches requiring follow-up
- Duplicate entries to de-duplicate

### Balance Difference
```sql
SELECT 
  bs.id,
  bs.balance_start,
  bs.balance_end,
  bs.balance_diff,
  ABS(bs.balance_end - bs.balance_start - ABS(SUM(bl.amount))) as calculated_diff
FROM bank_statement bs
JOIN bank_line bl ON bl.bank_statement_id = bs.id
GROUP BY bs.id, bs.balance_start, bs.balance_end, bs.balance_diff
HAVING ABS(bs.balance_end - bs.balance_start - ABS(SUM(bl.amount))) > 0.01;
```

## Reconciliation Matching Types

### 1. Exact Match
- Statement amount = Move line amount
- Both marked as matched
- Reconciliation complete for this line

### 2. Partial Match
- Statement amount > Move line amount
- Remaining amount becomes outstanding
- One statement line matches one or more move lines
- Residual amount tracked

### 3. Double Match
- Two statement lines combine to match one move line
- Common when statement has fees or charges separate from principal
- Both statement lines marked as matched
- Move line marked as fully reconciled

### 4. No Match
- Line remains unreconciled
- Appears in exception report
- Requires manual investigation
- Can be marked as adjusted or skipped

## Odoo 19 Parity Features
- ✅ Bank statement import (CSV, XML, OFQ formats)
- ✅ Statement line parsing and automatic matching
- ✅ Multiple match types: exact, partial, double
- ✅ Outstanding item tracking
- ✅ Balance difference validation
- ✅ Reconciliation state workflow: draft → validated → reconciled
- ✅ Matched move line tracking
- ✅ Matched journal entry tracking
- ✅ Exception reporting for unmatched items
- ✅ Balance reconciliation per statement
- ✅ Currency conversion for foreign currency statements
- ✅ Reconciliation history and audit trail
- ✅ Bank journal association
- ✅ Statement line labels and references
- ✅ Partial reconciliation support
- ✅ Multiple bank accounts per company
- ✅ Reconciliation reports and summaries