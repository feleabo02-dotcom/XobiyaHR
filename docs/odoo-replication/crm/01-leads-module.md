# CRM Module Replication: Leads Management

## Overview
This document describes the leads management module replicated from Odoo 19 Community CRM into xobiyaERP. The implementation uses Laravel API (Sanctum tokens) + React UI with MySQL backend.

## Database Schema
- **Table**: `crm_leads`
- **Key Fields**: `id`, `name`, `company_id`, `stage_id`, `status` (new|qualified|converted|lost), `type` (lead|opportunity), `probability`, `expected_revenue`, `source`, `medium`, `campaign`, `phone`, `email`, `description`, `contact_name`, `function`, `website`, `lang_id`, `address_line1`, `address_line2`, `city`, `state_region`, `postal_code`, `country`, `priority`, `active`, `won_status`, `lost_reason_id`, `date_closed`, `created_at`

## API Endpoints

### GET /api/crm/leads
List leads with pagination, filtering, and search.

**Query Parameters**:
- `page` (default: 1)
- `per_page` (default: 20)
- `search` - Search by name, email, or phone
- `status` - Filter by status (new|qualified|converted|lost)
- `stage_id` - Filter by stage
- `type` - Filter by lead/opportunity

**Response**:
```json
{
  "data": [...],
  "total": 1247,
  "page": 1,
  "per_page": 20
}
```

### POST /api/crm/leads
Create a new lead.

**Required**: `name`
**Optional**: type, status, stage_id, expected_revenue, probability, source, medium, campaign, phone, email, description, contact_name, function, website, lang_id, address_line1, address_line2, city, state_region, postal_code, country, priority, active

### GET /api/crm/leads/{id}
Get a single lead with relations: company, user, stage, lostReason, recurringPlan, tags.

### PUT /api/crm/leads/{id}
Update lead fields.

### DELETE /api/crm/leads/{id}
Soft delete lead (sets status to 'converted' or permanently deletes).

### POST /api/crm/leads/{id}/convert
Convert lead to opportunity. **Requirements**: probability must be 100%, lead type must be 'lead'.

### POST /api/crm/leads/{id}/mark-won
Mark lead as won. Updates won_status to 'won', probability to 100, sets date_closed.

### POST /api/crm/leads/{id}/mark-lost
Mark lead as lost. Accepts optional `lost_reason_id` from `crm_lost_reasons` table.

### POST /api/crm/leads/{id}/restore
Restore a lead from lost/converted back to status 'new'.

## Workflow Transitions
- **new → qualified**: When probability > 0 and stage is not final
- **qualified → won**: When probability = 100 and won_status is set
- **qualified → lost**: When mark-lost action is performed
- **lost → new**: Restore action returns lead to new status
- **lead → opportunity**: Convert action when probability = 100

## Permissions
- `crm.read` - View leads list and details
- `crm.write` - Create and update leads
- `crm.delete` - Delete leads
- `crm.convert` - Convert leads to opportunities
- `crm.won` - Mark leads as won
- `crm.lost` - Mark leads as lost
- `crm.restore` - Restore leads

## Odoo 19 Parity Features
- ✅ Unified lead/opportunity management
- ✅ Stage pipeline with probability tracking
- ✅ Conversion wizard (lead → opportunity)
- ✅ Duplicate lead detection and merge (Blocked - requires external service)
- ✅ Activity tracking per lead
- ✅ Lost reason tracking
- ✅ Probability-based forecasting
- ✅ Expected revenue roll-up per stage