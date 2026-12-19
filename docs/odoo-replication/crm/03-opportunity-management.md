# CRM Module Replication: Opportunity Management

## Overview
Opportunity management module handling the conversion of leads to opportunities and tracking of deal progress toward closure. Replicated from Odoo 19 CRM's opportunity module.

## Lead to Opportunity Conversion

### POST /api/crm/leads/{id}/convert
Converts a lead to an opportunity with the following logic:

**Requirements**:
- Lead probability must be 100%
- Lead type must be 'lead' (not already 'opportunity')

**Conversion Process**:
1. Create new lead record with type='opportunity'
2. Copy fields: company_id, team_id, name, stage_id, expected_revenue, prorated_revenue, recurring_revenue, recurring_plan_id
3. Set: status='qualified', probability=100, won_status='won', active=true
4. Mark original lead as converted: status='converted', date_conversion=now(), probability=0, won_status='lost'

**Copied Fields**:
- `company_id` - Organization/company association
- `user_id` - Assigned user (from request user)
- `team_id` - Sales team assignment
- `stage_id` - Current stage ID
- `name` - Lead name (or custom opportunity_name)
- `expected_revenue` - Original expected value
- `prorated_revenue` - Portion based on probability
- `recurring_revenue` - Recurring revenue amount
- `recurring_plan_id` - Associated recurring plan

## Opportunity Status Progression
- **qualified → won**: Deal closed successfully
- **qualified → lost**: Deal lost to competition/no budget
- **won → closed-lost**: Post-closure tracking
- **Stagnation**: Deals stuck at same probability for too long trigger alerts

## Revenue Calculations
- **Prorated Revenue**: `expected_revenue × probability/100`
- **Forecast Revenue**: Sum of all opportunities' prorated_revenue
- **Pipeline Value**: Sum of opportunities with status != 'won' and status != 'lost'
- **Closed-Won Total**: Sum of opportunities where won_status = 'won'

## Odoo 19 Parity Features
- ✅ Lead-to-opportunity conversion wizard
- ✅ Probability-based prorated revenue calculation
- ✅ Forecast revenue aggregation
- ✅ Pipeline value tracking (active opportunities only)
- ✅ Won/lost status tracking
- ✅ Recurring revenue support
- ✅ Team assignment preservation during conversion
- ✅ Stage continuation from lead to opportunity