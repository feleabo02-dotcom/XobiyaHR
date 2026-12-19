# CRM Module Replication: Permissions and Security

## Overview
Permissions and security module controlling access to CRM data and functionality based on user roles, tenant isolation, and RBAC. Replicated from Odoo 19 CRM's access control system.

## Role-Based Access Control (RBAC)

### Permission Matrix

| Role | Read | Write | Delete | Convert | Won | Lost | Restore | Configure |
|---|---|---|---|---|---|---|---|---|
| **admin** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| **manager** | ✓ | ✓ | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ |
| **sales** | ✓ | ✓ | ✗ | ✓ | ✓ | ✓ | ✓ | ✗ |
| **accountant** | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| **viewer** | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |

### Permission Definitions

#### `crm.read`
- View leads list (`GET /api/crm/leads`)
- View single lead (`GET /api/crm/leads/{id}`)
- View stages (`GET /api/crm/stages`)
- View teams (`GET /api/crm/teams`)
- View lost reasons (`GET /api/crm/lost-reasons`)
- View activities (`GET /api/crm/activities`)
- View pipeline (`GET /api/crm/stages`)
- View reports (`GET /api/crm/settings` - read-only)

#### `crm.write`
- Create leads (`POST /api/crm/leads`)
- Update leads (`PUT /api/crm/leads/{id}`)
- Update stages (limited - admin only typically)
- Update teams (admin only)

#### `crm.delete`
- Delete leads (admin only, soft delete preferred)
- Cannot delete won opportunities (blocked)
- Cannot delete leads with associated activities (blocked unless cascade)

#### `crm.convert`
- Convert lead to opportunity (`POST /api/crm/leads/{id}/convert`)
- Requires probability = 100%
- Only available for leads with type='lead'
- Creates new opportunity record, marks lead as converted

#### `crm.won`
- Mark lead/opportunity as won (`POST /api/crm/leads/{id}/mark-won`)
- Sets won_status='won', probability=100, date_closed=now()
- Updates status from qualified→won typically
- May require manager approval depending on configuration

#### `crm.lost`
- Mark lead/opportunity as lost (`POST /api/crm/leads/{id}/mark-lost`)
- Requires lost_reason_id (or default if not provided)
- Sets probability=0, won_status='lost', status='lost'
- Triggers lost reason analytics increment

#### `crm.restore`
- Restore lead from lost/converted (`POST /api/crm/leads/{id}/restore`)
- Returns status to 'new'
- Clears lost_reason_id, sets probability=0, won_status='pending'
- Available only to admin and manager roles

#### `crm.configure`
- Configure CRM settings (admin only)
- Manage stages, lost reasons, tags
- Configure scoring fields and frequencies
- Manage team assignments
- Cannot be assigned to sales or viewer roles

## Tenant Isolation (Multi-Company)

### Company-ID Filtering
All CRM API endpoints automatically filter by `company_id` from the authenticated user's token:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
// Decoded payload includes: companyId: 5, role: 'sales'
```

**Automatic Filtering**:
```sql
-- All CRM queries include: WHERE company_id = 5
SELECT * FROM crm_leads WHERE company_id = 5 AND ...;
SELECT * FROM crm_stages WHERE company_id = 5;
SELECT * FROM crm_teams WHERE company_id = 5;
```

**Tenant-Aware Routes**:
- `routes/api.php` uses Sanctum middleware: `auth:sanctum`
- Each CRM controller method receives `req.companyId` from JWT
- Database queries use `where('company_id', req.companyId)`
- Cross-tenant data access is blocked at the database level

### Company Switching
Users with `isSuperAdmin` role or specific `configure` permission can:
1. Switch between accessible companies via dropdown
2. View leads from different companies (filtered by access level)
3. Create leads in different companies (if permission allows)
4. Generate cross-company reports

## Security Features

### Input Validation
- All API requests validated via Laravel Form Requests or manual validation
- Required fields enforced (name for leads)
- Enum validation for status, priority, source, medium types
- Email format validation
- URL format validation for website field
- SQL injection prevention via Eloquent ORM parameterized queries
- XSS prevention via Blade/htmL escaping in frontend

### Authentication & Session Management
- **Sanctum Token Authentication**: Personal access tokens or password grant
- **Token Lifetime**: 24 hours by default, configurable via JWT_SECRET
- **Token Revocation**: Individual tokens can be revoked
- **Concurrent Session Control**: Max active tokens per user (configurable)
- **Automatic Logout**: On password change or token revocation

### Data Protection
- **PII Fields**: email, phone, company name classified as PII
- **Data Retention**: Configurable retention policy for deleted leads
- **Audit Logging**: All CRUD operations logged with user, timestamp, changes
- **GDPR Compliance**: 
  - Right to be forgotten (delete leads with data cleanup)
  - Data export functionality (CSV/JSON export)
  - Consent tracking available in lead description field
  - Anonymization options for lost reasons

### Row-Level Security (RLS)
Database-level security ensuring users can only access their company's data:
```sql
-- Example RLS policy (PostgreSQL)
ALTER TABLE crm_leads ROW LEVEL SECURITY ENABLE;
CREATE POLICY company_isolation ON crm_leads
USING (company_id = current_setting('app.current_company_id'));
```

**Note**: Currently implemented at application layer (Laravel `where('company_id', ...)`), can be enhanced with database RLS.

## Permission Enforcement Flow

### API Request Lifecycle
1. **Auth Middleware** (`verifyToken`): Validates Bearer token, decodes JWT
2. **Company ID Extraction**: `req.companyId = decoded.companyId`
3. **Permission Check** (`requirePermission`): 
   - Looks up user permissions from JWT `permissions` array
   - Checks if `module: 'crm'` and `action: 'read'` (or other) exists
   - If not found, returns 403 Forbidden
4. **Route Execution**: If permission granted, handler executes with `req.companyId` filter
5. **Response**: Data returned or error if validation fails

**Error Response** (403 Forbidden):
```json
{
  "error": "Forbidden: no crm read permission"
}
```

### Frontend Permission Handling
- **Button Visibility**: CRM actions buttons shown/hidden based on user roles
- **Menu Access**: CRM module visible only to authorized roles in sidebar navigation
- **Tab Access**: Settings tabs visible based on permissions
- **Command Palette**: CRM actions available via Cmd+K/CTRL+K only if authorized
- **Toast Notifications**: Permission-denied messages shown if user tries unauthorized action

## Odoo 19 Parity Features
- ✅ Role-based access control (admin/manager/sales/accountant/viewer)
- ✅ Permission matrix per module/action
- ✅ Tenant isolation via company_id filtering
- ✅ Cross-tenant data access prevention
- ✅ Super admin / multi-company switching
- ✅ PII data classification and GDPR compliance features
- ✅ Audit logging of all CRUD operations
- ✅ Input validation and sanitization
- ✅ Sanctum token-based authentication
- ✅ Permission-denied frontend UI states
- ✅ Webhook permission requirements