# Accounting Module Replication: Chart of Accounts

## Overview
Chart of Accounts module for managing the financial structure of the company, including accounts, categories, and hierarchy. Replicated from Odoo 19 Accounting module.

## Database Schema

### Table: `accounts`
- **Key Fields**: `id`, `company_id`, `code`, `name`, `amharic_name`, `description`, `account_type`, `parent_code`, `is_active`, `is_system`, `sequence`, `currency`, `metadata`, `created_at`, `updated_at`

**Account Types**:
- `asset` - Assets (fixed assets, current assets)
- `liability` - Liabilities (loans, payables)
- `equity` - Equity (capital, retained earnings)
- `income` - Income/Revenue
- `expense` - Expenses
- `receivable` - Accounts Receivable
- `payable` - Accounts Payable

**Related Tables**:
- `journals` - Journals associated with accounts
- `account_move_line` - Transaction lines using this account
- `accounts` - Self-referential parent/child hierarchy

## API Endpoints

### GET /api/accounts
List accounts with filtering and pagination.

**Query Parameters**:
- `page` (default: 1)
- `per_page` (default: 20)
- `account_type` - Filter by account type
- `active` - Filter by active status (true/false)
- `search` - Search by name, code, or Amharic name
- `parent_code` - Filter by parent account
- `currency` - Filter by currency

**Response**:
```json
{
  "data": [...],
  "total": 127,
  "page": 1,
  "per_page": 20
}
```

### POST /api/accounts
Create a new account.

**Required**: `code`, `name`, `account_type`
**Optional**: `amharic_name`, `description`, `parent_code`, `is_active`, `is_system`, `sequence`, `currency`, `attributes`

### GET /api/accounts/{id}
Get a single account with parent/children relationships and move line summary.

### PUT /api/accounts/{id}
Update account fields.

### DELETE /api/accounts/{id}
Delete account (blocked if account has associated journal entries).

### GET /api/accounts/tree
Get account tree hierarchy for display in tree view.

## Account Hierarchy

### Parent-Child Relationships
- Accounts can have unlimited parent/child levels
- Parent code references the `code` field of another account
- Tree view displays hierarchical structure
- Reports can filter by account path

### Example Hierarchy
```
1000 - Assets
  1100 - Current Assets
    1110 - Bank Accounts
    1120 - Accounts Receivable
  1200 - Fixed Assets
    1210 - Buildings
    1220 - Equipment
```

## Odoo 19 Parity Features
- ✅ Multi-level account hierarchy with parent-child relationships
- ✅ Account codes (unique, 50 chars max)
- ✅ Amharic name support (localization)
- ✅ Account types classification (asset/liability/equity/income/expense)
- ✅ System vs user-defined accounts
- ✅ Active/inactive status control
- ✅ Sequence ordering for display
- ✅ Currency assignment per account
- ✅ Deep search by name, code, or localized name
- ✅ Tree hierarchy visualization
- ✅ Deletion protection (blocked if entries exist)
- ✅ Company-level isolation