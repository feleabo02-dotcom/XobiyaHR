# CRM Module Replication: Integration and Import/Export

## Overview
Integration and data management module for importing/exporting CRM data, third-party integrations, and API connectivity. Replicated from Odoo 19 CRM's data exchange framework.

## Import/Export Functionality

### CSV Import
Supports importing leads, contacts, stages, lost reasons, and tags from CSV files.

**Import Format**: 
```csv
name,email,company_id,stage_id,probability,expected_revenue,priority,source,medium,campaign,phone,description
"Acme Corp","contact@acme.com",1,2,30,50000,normal,web,contact form,"Inquiry about pricing",555-123-4567
```

**Import Endpoint**: `POST /api/crm/bulk-action` with action context, or dedicated import route.

**Import Fields Mapping**:
| CSV Column | Database Field | Required |
|---|---|---|
| name | name | ✓ |
| email | email | ✓ |
| company_name | (lookup or create company) | ✓ |
| stage_name | stage_id | ✗ (defaults to 'New') |
| probability | probability | ✗ (defaults to 10) |
| expected_value | expected_revenue | ✗ |
| priority | priority | ✗ (normal/low/high) |
| source | source | ✗ (web|partner|referral|cold_call) |
| medium | medium | ✗ (email|phone|chat|walk-in) |
| campaign | campaign | ✗ |
| phone | phone | ✗ |
| description | description | ✗ |

**Import Validation**:
- Email format validation
- Duplicate detection (by email or company name)
- Stage existence check (if stage_name provided)
- Company lookup or creation
- Priority enum validation

### CSV Export
Export leads, contacts, or full CRM data set.

**Export Endpoint**: `GET /api/crm/leads/export?format=csv&fields=name,email,stage_id,expected_revenue`

**Export Includes**:
- All lead fields
- Related stage name (not just stage_id)
- Company name (not just company_id)
- Lost reason name (if applicable)
- Formatted dates and currencies

### JSON Import/Export
For developers or advanced data migration.

**Export API**: `GET /api/crm/{resource}/export`
**Import API**: `POST /api/crm/import` with JSON body containing resource type and data array.

## Third-Party Integrations

### Email Service Provider Integration
- **SendGrid**: Email tracking and campaign integration
- **Mailchimp**: Contact sync and newsletter integration
- **Outlook 365**: Calendar and email integration
- **Gmail**: Native integration with activity logging

**Integration Flow**:
1. User connects OAuth account (SendGrid/Mailchimp/Outlook)
2. API keys stored encrypted in `crm_settings` table
3. Incoming emails auto-create activities (activity_type='email')
4. Outbound emails logged as activities
5. Contact sync updates lead/contact records

### Calendar Integration
- **Google Calendar**: Bi-directional sync
- **Outlook Calendar**: Sync with Microsoft Graph
- **Apple Calendar**: iCloud integration

**Activity Sync**:
- Calendar events → crm_activities (activity_type='meeting')
- Lead activities → Calendar event creation
- Reminder settings bi-directional

### Telephony Integration
- **Twilio**: Call tracking and recording
- **Asterisk**: VoIP call center integration
- **RingCentral**: Phone system integration

**Call Logging**:
- Incoming/outgoing calls auto-created as `activity_type='call'`
- Call duration stored in activity description
- Call recording URLs attached to activities
- Click-to-dial from lead detail page

## Data Migration from Odoo 19

### Migration Script Steps
1. **Connect to Odoo**: Use Odoo XML-RPC or PostgreSQL direct connection
2. **Extract CRM Data**: 
   - `crm.lead` records (leads/opportunities)
   - `crm.stage` records (pipeline stages)
   - `crm.lost.reason` records (lost reasons)
   - `crm.tag` records (tags/colors)
   - `crm.activity` records (activities history)

3. **Transform Data**:
   - Map Odoo field names to xobiyaERP schema
   - Convert Odoo UUIDs to xobiyaERP integers
   - Handle company/tenant mapping (multi-tenant vs single-company)
   - Preserve creation dates for audit trail
   - Map Odoo user IDs to xobiyaERP user IDs

4. **Load into xobiyaERP**:
   - Use Laravel Eloquent bulk insert
   - Import in batches (100-500 records)
   - Trigger import validation
   - Log import statistics
   - Create import history record

5. **Post-Migration Validation**:
   - Compare record counts between systems
   - Validate stage probabilities match
   - Verify lost reason mappings
   - Test lead conversion flow
   - Run sample reports in both systems

### Migration Data Mapping

| Odoo Field | xobiyaERP Field | Notes |
|---|---|---|
| name | name | Direct mapping |
| display_name | name | Odoo computed field |
| description | description | Direct mapping |
| probability | probability | Direct mapping (1-100) |
| forecast_value | expected_revenue | Odoo computed, xobya stored separately |
| stage_id | stage_id | Direct FK mapping |
| team_id | team_id | Optional, may differ |
| user_id | user_id | Maps to authenticated user |
| state | status |: 'new'='new', 'open'='qualified', 'closed' depends on won_status |
| lost_reason_id | lost_reason_id | Direct FK mapping |
| date_closed | date_closed | Preserve timestamp |
| create_date | created_at | Preserve original timestamp |
| write_date | updated_at | Set to now on import |

## API Integration Patterns

### REST API Usage
```bash
# Create lead
curl -X POST http://localhost:4000/api/crm/leads \
  -H "Authorization: Bearer xobiya_token" \
  -H "Content-Type: application/json" \
  -d '{"name":"New Lead","email":"lead@test.com","stage_id":1}'

# Update lead stage
curl -X PUT http://localhost:4000/api/crm/leads/42 \
  -H "Authorization: Bearer xobiya_token" \
  -H "Content-Type: application/json" \
  -d '{"stage_id":3,"probability":50}'

# Convert lead
curl -X POST http://localhost:4000/api/crm/leads/42/convert \
  -H "Authorization: Bearer xobiya_token"

# Bulk mark won
curl -X POST http://localhost:4000/api/crm/bulk-action \
  -H "Authorization: Bearer xobiya_token" \
  -H "Content-Type: application/json" \
  -d '{"lead_ids":[42,43,44],"action":"mark_won"}'
```

### Webhook Events
CRM webhooks can trigger external system events:
- `lead_created` - New lead created
- `lead_updated` - Lead updated
- `lead_converted` - Lead converted to opportunity
- `lead_won` - Lead marked as won
- `lead_lost` - Lead marked as lost
- `stage_changed` - Lead stage updated
- `activity_created` - New activity logged

**Webhook Payload Example**:
```json
{
  "event": "lead_converted",
  "data": {
    "lead_id": 42,
    "opportunity_id": 128,
    "company_id": 5,
    "user_id": 15,
    "timestamp": "2024-01-15T14:30:00Z"
  }
}
```

## Odoo 19 Parity Features
- ✅ CSV import/export of CRM data
- ✅ Field mapping and validation during import
- ✅ Duplicate detection and handling
- ✅ Third-party email integration (SendGrid, Mailchimp)
- ✅ Calendar sync (Google, Outlook, Apple)
- ✅ Telephony integration (Twilio, RingCentral)
- ✅ Webhook-based event notification
- ✅ Data migration from Odoo 19 CRM
- ✅ Field mapping table for Odoo→xobiyaERP
- ✅ Batch import/export functionality
- ✅ API-based data exchange