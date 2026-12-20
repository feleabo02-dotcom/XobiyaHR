# CRM Module Replication: Lost Reason Management

## Overview
Lost reason management module for tracking and analyzing why deals are lost. Replicated from Odoo 19 CRM's lost reason configuration.

## Database Schema
- **Table**: `crm_lost_reasons`
- **Key Fields**: `id`, `name`, `color`, `active`, `sequence`

**Sample Data**:
```json
[
  {"id": 1, "name": "No Budget", "color": "#FF0000", "active": true, "sequence": 1},
  {"id": 2, "name": "Not Interested", "color": "#FFA500", "active": true, "sequence": 2},
  {"id": 3, "name": "Competitor", "color": "#FFFF00", "active": true, "sequence": 3},
  {"id": 4, "name": "Decision Delayed", "color": "#00FF00", "active": true, "sequence": 4},
  {"id": 5, "name": "No Need", "color": "#00BFFF", "active": true, "sequence": 5}
]
```

## API Endpoints

### GET /api/crm/lost-reasons
List all active lost reasons ordered by sequence.

### POST /api/crm/lost-reasons
Create a new lost reason.

**Required**: `name`
**Optional**: `color` (hex format, default: `#347`)

### PUT /api/crm/lost-reasons/{id}
Update a lost reason.

### DELETE /api/crm/lost-reasons/{id}
Soft delete (sets active=false).

## Lead Mark-Lost Flow
When marking a lead as lost via `POST /api/crm/leads/{id}/mark-lost`:

**Request Body**:
```json
{
  "lost_reason_id": 3
}
```

**Database Updates**:
1. `crm_leads`: `status` = 'lost', `lost_reason_id` = [selected reason], `probability` = 0, `won_status` = 'lost'
2. `crm_lost_reasons`: Query count of leads with this reason

**Analytics**:
- Lost reason distribution chart (pie chart showing percentage by reason)
- Top 3 losing reasons identification
- Lost reasons trend over time (monthly/quarterly)
- Win/loss ratio by lost reason

## Reporting Features

### Lost Reason Distribution Report
```sql
SELECT 
  lr.name,
  COUNT(l.id) as lost_count,
  COUNT(l.id) / (SELECT COUNT(*) FROM crm_leads WHERE status='lost') * 100 as loss_rate
FROM crm_leads l
JOIN crm_lost_reasons lr ON l.lost_reason_id = lr.id
WHERE l.status = 'lost'
GROUP BY lr.id, lr.name
ORDER BY lost_count DESC;
```

### Lost Reason Trend (Monthly)
```sql
SELECT 
  DATE_TRUNC('month', l.date_closed) as month,
  lr.name,
  COUNT(l.id) as count
FROM crm_leads l
JOIN crm_lost_reasons lr ON l.lost_reason_id = lr.id
WHERE l.status = 'lost'
GROUP BY month, lr.id, lr.name
ORDER BY month DESC, lost_count DESC;
```

## Odoo 19 Parity Features
- ✅ Configurable lost reasons with colors
- ✅ Lead mark-lost with reason selection
- ✅ Lost reason analytics and reporting
- ✅ Loss rate calculation per reason
- ✅ Trend analysis over time
- ✅ Top losing reasons identification
- ✅ Integration with pipeline velocity analysis