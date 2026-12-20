# Accounting Module Replication: Journals

## Overview
Journals module for recording financial transactions in chronological order. Replicated from Odoo 19 Accounting module.

## Database Schema

### Table: `journals`
- **Key Fields**: `id`, `company_id`, `code`, `name`, `type`, `currency`, `presentation_domain`, `is_active`, `sequence`, `description`, `created_at`, `updated_at`

**Journal Types**:
- `general` - General journal (default)
- `sales` - Sales journal
- `purchase` - Purchase journal
- `bank` - Bank journal
- `cash` - Cash journal
- `payroll` - Payroll journal

**Related Tables**:
- `account_move` - Entry headers using this journal
- `account_move_line` - Lines associated with journal entries

## API Endpoints

### GET /api/journals
List journals with filtering.

**Query Parameters**:
- `page` (default: 1)
- `per_page` (default: 20)
- `type` - Filter by journal type
- `active` - Filter by active status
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

### POST /api/journals
Create a new journal.

**Required**: `code`, `name`, `type`, `currency`
**Optional**: `presentation_domain`, `is_active`, `sequence`, `description`

### GET /api/journals/{id}
Get a single journal with associated move lines and entries.

### PUT /api/journals/{id}
Update journal information.

### DELETE /api/journals/{id}
Delete journal (blocked if journal has associated entries).

## Journal Operations

### Journal Creation
1. Define journal code (unique per company)
2. Set journal name and type
3. Configure currency
4. Set presentation domain for line display
5. Journal is ready for entry recording

### Entry Posting
- Journals control the type of entries that can be recorded
- Each journal entry must be posted to change state from `draft` to `posted`
- Posted entries are immutable and included in reports
- Draft entries can be modified or deleted

### Journal Deletion
- Blocked if journal has posted entries
- Can delete draft entries only
- Historical entries remain in system for audit

## Odoo 19 Parity Features
- ✅ Multiple journal types (general, sales, purchase, bank, cash, payroll)
- ✅ Journal codes (unique per company)
- ✅ Journal naming and description
- ✅ Currency assignment per journal
- ✅ Presentation domain for line display formatting
- ✅ Active/inactive status control
- ✅ Sequence ordering for journal listing
- ✅ Company-level isolation
- ✅ Entry posting workflow (draft → posted)
- ✅ Deletion protection (blocked if entries exist)
- ✅ Associated move lines tracking
- ✅ Chronological transaction recording