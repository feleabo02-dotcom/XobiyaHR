# CRM Module Replication: Teams and Assignment

## Overview
Team management module for sales team organization, member assignment, and stage-based responsibility allocation. Replicated from Odoo 19 CRM's team management system.

## Database Schema

### Table: `crm_teams`
- **Key Fields**: `id`, `name`, `sequence`, `active`, `member_count`, `sales_target`, `commission_rate`, `color`, `manager_id`

**Sample**:
```json
{"id": 1, "name": "Enterprise Sales", "sequence": 1, "active": true, "member_count": 12, "sales_target": 5000000, "commission_rate": 5, "color": "#18BC9C", "manager_id": 5}
```

### Table: `crm_team_members`
- **Key Fields**: `id`, `team_id`, `user_id`, `role`, `join_date`, `left_date`, `is_active`
- **Relations**: `users` - Users table (auth system)

**Sample**:
```json
{"id": 1, "team_id": 1, "user_id": 15, "role": "account_executive", "join_date": "2024-01-15", "is_active": true}
```

### Table: `crm_stage_team`
- **Key Fields**: `id`, `stage_id`, `team_id`, `assign_date`
- **Purpose**: Assign specific teams to manage deals at specific stages

**Sample**:
```json
{"id": 1, "stage_id": 2, "team_id": 1, "assign_date": "2024-01-20"}
```

## API Endpoints

### GET /api/crm/teams
List all active teams with member counts.

### GET /api/crm/teams/{id}
Get single team with members and stage relations.

**Response Includes**:
- Team details (name, target, commission, color)
- Team members with user info (name, email, role)
- Stage-team assignments (which stages this team manages)
- Member join dates and status

### POST /api/crm/teams
Create a new team.

**Required**: `name`
**Optional**: `sequence`, `active`, `sales_target`, `commission_rate`, `color`, `manager_id`

### POST /api/crm/teams/{id}/members
Add member to team.

**Required**: `user_id`
**Optional**: `role` (account_executive, account_manager, sales_rep, manager)

### POST /api/crm/teams/{id}/stages
Assign team to stage.

**Required**: `stage_id`

## Assignment Logic

### Default Team Assignment
When creating a lead/opportunity, the system:
1. Checks if lead has a `team_id` from source/routing rules
2. If no team assigned, defaults to user's primary team
3. If user has no team, falls back to first active team
4. If no teams exist, team_id is null (unassigned)

### Stage-Based Team Routing
Deals are routed to different teams based on stage:
- **Early stages** (New, Qualified): Assigned to SDR/BDR teams
- **Middle stages** (Proposition, Negotiation): Assigned to Account Executive teams
- **Late stages** (Proposal, Closing): Assigned to Senior Account Managers
- **Won/Lost**: No team reassignment needed

## Permissions
- `crm.read` - View teams and members
- `crm.configure` - Create, update, delete teams and members
- `crm.assign` - Assign leads/opportunities to teams and stages

## Odoo 19 Parity Features
- ✅ Team creation and management
- ✅ Member assignment with roles
- ✅ Stage-team assignments (which team manages which stage)
- ✅ Team sales targets and commission tracking
- ✅ Team-based lead/opportunity routing
- ✅ Member join date tracking
- ✅ Team member activity counting
- ✅ Department/functional team segregation