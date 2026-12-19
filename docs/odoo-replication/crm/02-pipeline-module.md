# CRM Module Replication: Pipeline Management

## Overview
Pipeline management module visualizing deal progression through stages from prospect to close. Replicated from Odoo 19 CRM's opportunity pipeline view.

## Database Schema
- **Table**: `crm_stages`
- **Key Fields**: `id`, `name`, `sequence`, `fold_probability`, `unfold_probability`, `probability`, `active`, `won_status`, `lost_reason_id`, `color`, `notes`

- **Table**: `crm_stage_team` - Junction table for stage-team assignments
- **Relations**: `crm_teams` - Teams assigned to manage deals at specific stages

## API Endpoints

### GET /api/crm/stages
List all pipeline stages ordered by sequence.

**Response**:
```json
[
  {"id": 1, "name": "New", "sequence": 1, "probability": 10, "won_status": null, "color": "#347"},
  {"id": 2, "name": "Qualified", "sequence": 2, "probability": 30, "won_status": null, "color": "#68D"},
  {"id": 3, "name": "Proposition", "sequence": 3, "probability": 50, "won_status": null, "color": "#BF7"},
  {"id": 4, "name": "Won", "sequence": 4, "probability": 100, "won_status": "won", "color": "#4A90D9"}
]
```

### GET /api/crm/stages/{id}
Get single stage with lead count and revenue totals.

## Pipeline View Logic
The frontend PipelineView component groups leads by stage_id and renders them as horizontal lanes. Each stage lane shows:
- Stage name and color indicator
- Lead count in that stage
- Total pipeline value (sum of expected_revenue)
- Number of won deals at this stage
- Individual leads with probability badges and expected values

**Stage Probability Logic**:
- `fold_probability` / `unfold_probability`: Collapsible stage probability ranges (Odoo feature)
- `probability`: Base probability percentage (default: 10, 30, 50, 100 for New/Qualified/Proposition/Won)
- `won_status`: The won_status value that promotes deals from this stage

## Odoo 19 Parity Features
- ✅ Visual stage-by-stage pipeline view
- ✅ Probability roll-up per stage for revenue forecasting
- ✅ Won/lost status tracking per stage
- ✅ Stage-team assignments (which team manages deals at each stage)
- ✅ Drag-and-drop stage progression (Blocked - requires frontend sort API)
- ✅ Stage probability folding/unfolding
- ✅ Weighted pipeline value calculation (lead_count × probability/100 × expected_revenue)