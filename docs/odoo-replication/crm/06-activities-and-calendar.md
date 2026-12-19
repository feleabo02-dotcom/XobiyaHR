# CRM Module Replication: Activities and Calendar

## Overview
Activities and calendar module for tracking interactions, meetings, and follow-ups associated with leads and opportunities. Replicated from Odoo 19 CRM's activity tracking system.

## Database Schema

### Table: `crm_activities`
- **Key Fields**: `id`, `lead_id`, `activity_type`, `summary`, `description`, `status` (planned|completed|cancelled), `scheduled_start`, `scheduled_end`, `location`, `attendees`, `reminder`, `is_private`, `created_at`

**Activity Types**:
```json
[
  {"id": 1, "name": "Call", "category": "communication"},
  {"id": 2, "name": "Email", "category": "communication"},
  {"id": 3, "name": "Meeting", "category": "appointment"},
  {"id": 4, "name": "Follow-up", "category": "task"},
  {"id": 5, "name": "Demo", "category": "presentation"},
  {"id": 6, "name": "Proposal", "category": "document"},
  {"id": 7, "name": "Task", "category": "action_item"}
]
```

### Table: `crm_activity_log` (optional)
- Tracks activity completion and status changes
- Fields: `activity_id`, `changed_by`, `changed_at`, `old_status`, `new_status`

## API Endpoints

### GET /api/crm/activities
List activities with filtering.

**Query Parameters**:
- `lead_id` - Filter by lead/opportunity
- `activity_type` - Filter by type (call|email|meeting|follow-up|demo|proposal|task)
- `status` - Filter by status (planned|completed|cancelled)
- `scheduled_start` - Filter by date range
- `company_id` - Tenant isolation

### POST /api/crm/activities
Create a new activity.

**Required**: `lead_id`, `activity_type`, `summary`
**Optional**: `description`, `status` (default: 'planned'), `scheduled_start`, `scheduled_end`, `location`, `attendees`, `reminder`, `is_private`

**Request Example**:
```json
{
  "lead_id": 42,
  "activity_type": "call",
  "summary": "Follow-up call regarding proposal",
  "description": "Call to discuss pricing and terms",
  "scheduled_start": "2024-01-15T14:30:00",
  "scheduled_end": "2024-01-15T15:00:00",
  "location": "Phone",
  "attendees": "john.doe@company.com",
  "reminder": true,
  "is_private": false
}
```

### PUT /api/crm/activities/{id}
Update activity status (mainly used to mark as completed).

### DELETE /api/crm/activities/{id}
Cancel/delete an activity.

## Calendar Integration

### Daily Agenda View
Activities scheduled for the current day, sorted by `scheduled_start`:
- Morning (before 12 PM)
- Afternoon (12 PM - 5 PM)
- Evening (after 5 PM)

### Activity Types by Category
- **Communication**: Calls, emails
- **Appointment**: Meetings, demos, calls
- **Task**: Follow-ups, to-do items
- **Document**: Proposals, quotes sent

### Reminder System
- Activities can have reminders enabled
- Reminder trigger: 15 min, 30 min, 1 hour, 1 day before
- Notification sent via frontend toast notifications
- Reminder stored in `reminder` field as boolean

### Private Activities
- `is_private` field restricts visibility
- Private activities only visible to lead owner and team members with `crm.configure` permission
- Visible in calendar but with lock icon indicator

## Reporting Features

### Activity Count per Lead
```sql
SELECT 
  l.id,
  l.name,
  COUNT(a.id) as activity_count,
  MAX(a.scheduled_start) as last_activity
FROM crm_leads l
LEFT JOIN crm_activities a ON a.lead_id = l.id AND a.status = 'planned'
GROUP BY l.id, l.name
ORDER BY activity_count DESC;
```

### Activity Type Distribution
```sql
SELECT 
  activity_type,
  COUNT(*) as count,
  CASE activity_type 
    WHEN 'call' THEN 'Communication'
    WHEN 'email' THEN 'Communication'  
    WHEN 'meeting' THEN 'Appointment'
    WHEN 'follow-up' THEN 'Task'
    WHEN 'demo' THEN 'Presentation'
    WHEN 'proposal' THEN 'Document'
    ELSE 'Other'
  end as category
FROM crm_activities
GROUP BY activity_type
ORDER BY count DESC;
```

### Upcoming Activities (Next 7 Days)
```sql
SELECT * FROM crm_activities
WHERE scheduled_start >= NOW() AND scheduled_start < NOW() + INTERVAL '7 days'
  AND status = 'planned'
ORDER BY scheduled_start ASC;
```

## Odoo 19 Parity Features
- ✅ Activity creation per lead/opportunity
- ✅ Multiple activity types (call, email, meeting, follow-up, demo, proposal, task)
- ✅ Scheduled start/end times with reminders
- ✅ Location and attendee tracking
- ✅ Private activity support
- ✅ Activity status tracking (planned|completed|cancelled)
- ✅ Activity filtering by lead, type, status, date range
- ✅ Daily/weekly agenda view
- ✅ Activity completion tracking and logging
- ✅ Calendar view integration
- ✅ Reminder/notifications system