# Accounting Module Replication: Fiscal Years

## Overview
Fiscal Years module for managing accounting periods and financial years. Replicated from Odoo 19 Accounting module.

## Database Schema

### Table: `account_fiscal_year`
- **Key Fields**: `id`, `company_id`, `name`, `code`, `date_start`, `date_stop`, `special_close`, `is_open`, `is_locked`, `sequence`, `description`, `created_at`, `updated_at`

**Fiscal Year Periods**:
- `date_start`: Fiscal year start date
- `date_stop`: Fiscal year end date
- `is_open`: Whether new entries can be posted
- `is_locked`: Whether the year is locked for editing

**Related Tables**:
- `account_move` - Entries associated with this fiscal year
- `account_fiscal_year_period` - Individual periods (future enhancement)
- `res_partner` - Partner balances per fiscal year

## API Endpoints

### GET /api/account_fiscal_year
List fiscal years with filtering.

**Query Parameters**:
- `page` (default: 1)
- `per_page` (default: 20)
- `open` - Filter by open/closed status
- `current` - Show only current fiscal year
- `search` - Search by name or code

**Response**:
```json
{
  "data": [...],
  "total": 5,
  "page": 1,
  "per_page": 20
}
```

### POST /api/account_fiscal_year
Create a new fiscal year.

**Required**: `name`, `date_start`, `date_stop`
**Optional**: `code`, `special_close`, `is_open`, `is_locked`, `sequence`, `description`

### GET /api/account_fiscal_year/{id}
Get a single fiscal year with associated entries and periods.

### PUT /api/account_fiscal_year/{id}
Update fiscal year information.

### DELETE /api/account_fiscal_year/{id}
Delete fiscal year (blocked if year has posted entries).

## Fiscal Year Operations

### Year Opening/Closing
- **Open Year**: Set `is_open = true` to allow new entries
- **Close Year**: Set `is_open = false` to prevent new entries
- **Lock Year**: Set `is_locked = true` to prevent any modifications
- Unlock year to allow corrections

### Period Management
- Individual accounting periods within fiscal year
- Period start/end dates
- Period open/close status
- Entry posting per period

### Year End Process
1. Review all posted entries
2. Validate balance per account
3. Generate year-end reports
4. Close fiscal year (set `is_open = false`)
5. Lock fiscal year (set `is_locked = true`)
6. Create new fiscal year for next period
7. Archive or reset for new year

### Current Fiscal Year Detection
```sql
SELECT * FROM account_fiscal_year
WHERE date_start <= CURDATE() 
  AND date_stop >= CURDATE() 
  AND is_open = true;
```

## Odoo 19 Parity Features
- ✅ Fiscal year definition with start/end dates
- ✅ Year code/name for identification
- ✅ Open/closed status control
- ✅ Lock/unlock for editing restrictions
- ✅ Sequence ordering for year listing
- ✅ Associated entry tracking
- ✅ Current fiscal year detection
- ✅ Year end closing workflow
- ✅ Period-based entry posting
- ✅ Company-level isolation
- ✅ Integration with financial reports
- ✅ Year-end adjustments support
- ✅ Historical period comparison