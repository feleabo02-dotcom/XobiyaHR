# CRM Module Replication: Reporting and Metrics

## Overview
Reporting and metrics module providing CRM analytics, dashboards, and performance tracking. Replicated from Odoo 19 CRM's reporting framework.

## Key Metrics Calculations

### 1. Pipeline Metrics
```sql
-- Total Pipeline Value (active, non-won deals)
SELECT COALESCE(SUM(expected_revenue), 0) as pipeline_value
FROM crm_leads
WHERE status != 'lost' AND won_status != 'won';

-- Weighted Pipeline (probability-adjusted)
SELECT COALESCE(SUM(expected_revenue * probability / 100), 0) as weighted_pipeline
FROM crm_leads
WHERE won_status IS DISTINCT FROM 'won';

-- Active Opportunities Count
SELECT COUNT(*) as active_count
FROM crm_leads
WHERE won_status IS DISTINCT FROM 'won' AND status != 'lost';
```

### 2. Conversion Metrics
```sql
-- Lead to Opportunity Conversion Rate
SELECT 
  COUNT(CASE WHEN type = 'opportunity' THEN 1 END)::float / 
  NULLIF(COUNT(CASE WHEN type = 'lead' THEN 1 END), 0) * 100 as conversion_rate
FROM crm_leads;

-- Won Rate (of all leads ever created)
SELECT 
  COUNT(CASE WHEN won_status = 'won' THEN 1 END)::float / 
  NULLIF(COUNT(*), 0) * 100 as overall_won_rate
FROM crm_leads;

-- Lost Rate
SELECT 
  COUNT(CASE WHEN status = 'lost' THEN 1 END)::float / 
  NULLIF(COUNT(*), 0) * 100 as overall_lost_rate
FROM crm_leads;
```

### 3. Sales Velocity
```sql
-- Average Deal Size
SELECT COALESCE(AVG(expected_revenue), 0) as avg_deal_size
FROM crm_leads
WHERE won_status = 'won';

-- Average Sales Cycle Length
SELECT 
  AVG(EXTRACT(EPOCH FROM (date_closed - created_at)) / 86400) as avg_cycle_days
FROM crm_leads
WHERE won_status = 'won' AND date_closed IS NOT NULL;

-- Deals Per Day
SELECT 
  COUNT(*) / NULLIF(EXTRACT(EPOCH FROM (MAX(created_at) - MIN(created_at)) / 86400), 0) as deals_per_day
FROM crm_leads
WHERE created_at BETWEEN NOW() - INTERVAL '30 days' AND NOW();
```

## Dashboard Widgets

### 1. KPI Cards (Top of Dashboard)
- **Total Leads**: Count of all leads (new + qualified + converted + lost)
- **Pipeline Value**: Weighted pipeline amount
- **Conversion Rate**: Lead → opportunity → won percentage
- **Average Deal Size**: Mean of won opportunities' expected_revenue
- **This Month's Revenue**: Sum of won opportunities' expected_revenue closed this month

### 2. Stage Distribution Chart
Bar chart showing lead count and total value per pipeline stage.

### 3. Lost Reason Pie Chart
Distribution of lost deals by lost_reason_id.

### 4. Win/Loss Trend Line
Monthly win rate and loss rate over the past 12 months.

### 5. Top Sales Reps
Ranking by deals closed (won_status = 'won') count and revenue.

## Pre-Built Reports

### Report: Lead Funnel Analysis
```
Stage          | Lead Count | % of Total | Avg Probability | Weighted Value
New            |     1247   |    35%     |        10%      |  $124,700
Qualified       |     892    |    25%     |        30%      |  $267,600
Proposition     |     417    |    12%     |        50%      |  $208,500
Won             |     234    |    6.6%    |       100%      |  $468,000
Lost             |     158    |    4.5%    |         0%      |        $0
```

### Report: Sales Performance by Team
```sql
SELECT 
  t.name as team_name,
  COUNT(l.id) as total_deals,
  COUNT(CASE WHEN l.won_status = 'won' THEN 1 END) as won_deals,
  COUNT(CASE WHEN l.won_status = 'won' THEN 1 END)::float / COUNT(l.id) * 100 as win_rate,
  COALESCE(SUM(CASE WHEN l.won_status = 'won' THEN l.expected_revenue ELSE 0 END), 0) as revenue
FROM crm_leads l
JOIN crm_teams t ON l.team_id = t.id
GROUP BY t.id, t.name
ORDER BY revenue DESC;
```

### Report: Sales Rep Performance
```sql
SELECT 
  u.name as rep_name,
  u.email as rep_email,
  COUNT(l.id) as total_deals,
  COUNT(CASE WHEN l.won_status = 'won' THEN 1 END) as won_deals,
  COALESCE(SUM(CASE WHEN l.won_status = 'won' THEN l.expected_revenue ELSE 0 END), 0) as revenue,
  COALESCE(AVG(l.probability), 0) as avg_probability
FROM crm_leads l
JOIN users u ON l.user_id = u.id
GROUP BY u.id, u.name, u.email
ORDER BY revenue DESC;
```

### Report: Aging Pipeline
```sql
SELECT 
  CASE 
    WHEN created_at < NOW() - INTERVAL '90 days' THEN '90+ days'
    WHEN created_at < NOW() - INTERVAL '60 days' THEN '60-90 days'
    WHEN created_at < NOW() - INTERVAL '30 days' THEN '30-60 days'
    ELSE '0-30 days'
  end as age_bucket,
  COUNT(*) as lead_count,
  COALESCE(SUM(expected_revenue), 0) as bucket_value
FROM crm_leads
GROUP BY age_bucket
ORDER BY 
  CASE age_bucket 
    WHEN '0-30 days' THEN 1
    WHEN '30-60 days' THEN 2
    WHEN '60-90 days' THEN 3
    ELSE 4
  END;
```

## Odoo 19 Parity Features
- ✅ Pipeline value and weighted pipeline calculation
- ✅ Conversion rate tracking (lead → opportunity → won)
- ✅ Sales velocity metrics (cycle length, deals per day)
- ✅ KPI dashboard cards (total leads, conversion, avg deal size)
- ✅ Stage distribution visualization
- ✅ Lost reason analytics
- ✅ Win/loss trend tracking
- ✅ Sales rep performance ranking
- ✅ Lead aging/funnel analysis
- ✅ Team-wise revenue and win rate reporting
- ✅ Custom date range report filtering