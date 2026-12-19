# CRM Module Replication: Workflow Automation

## Overview
Workflow automation module for defining business rules, triggers, and automated processes within the CRM. Replicated from Odoo 19 CRM's workflow engine.

## Pre-Built Workflow Rules

### 1. Lead Scoring Automation
Automatically updates lead probability based on engagement activities.

**Rule Conditions**:
- **Trigger**: New activity created for lead
- **Conditions**:
  - Activity type = 'email' → probability += 5%
  - Activity type = 'meeting' → probability += 10%
  - Activity type = 'call' → probability += 3%
  - Activity type = 'demo' → probability += 15%
  - Lead has not been contacted in 7 days → probability -= 5%
  - Probability capped at 100%, minimum 0%

**Rule Actions**:
- Update `crm_leads.probability` field
- Send notification to assigned sales rep
- Create follow-up task if probability drops below 20%

**Implementation**:
```sql
-- Trigger-like logic via application events
CREATE OR REPLACE FUNCTION update_lead_probability()
RETURNS TRIGGER AS $$
BEGIN
  -- In a full implementation, would use PostgreSQL triggers
  -- or queue-based automation
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
```