# Accounting Module Replication: Financial Reports

## Overview
Financial Reports module for generating balance sheets, income statements, and other financial reports. Replicated from Odoo 19 Accounting module.

## Report Types

### 1. Balance Sheet
```sql
SELECT 
  ac.code,
  ac.name AS account_name,
  SUM(CASE WHEN al.debit > al.credit THEN al.debit - al.credit ELSE 0 END) AS debit_total,
  SUM(CASE WHEN al.credit > al.debit THEN al.credit - al.debit ELSE 0 END) AS credit_total,
  SUM(al.debit) AS total_debit,
  SUM(al.credit) AS total_credit
FROM account_move_line al
JOIN account_move am ON al.move_id = am.id
JOIN accounts ac ON al.account_id = ac.id
WHERE am.date >= '2024-01-01' AND am.date <= '2024-12-31'
  AND am.state = 'posted'
  AND ac.is_active = true
GROUP BY ac.code, ac.name
ORDER BY ac.code;
```

**Balance Sheet Structure**:
- **Assets**: Fixed assets, current assets, bank accounts, receivables
- **Liabilities**: Loans, payables, accrued expenses
- **Equity**: Capital, retained earnings, current year profit/loss
- **Classification**: Current vs. non-current for assets/liabilities

### 2. Income Statement (P&L)
```sql
SELECT 
  ac.code,
  ac.name AS account_name,
  SUM(al.debit) AS total_debit,
  SUM(al.credit) AS total_credit,
  CASE WHEN SUM(al.debit) > SUM(al.credit) THEN SUM(al.debit) - SUM(al.credit) 
       ELSE 0 END AS net_debit,
  CASE WHEN SUM(al.credit) > SUM(al.debit) THEN SUM(al.credit) - SUM(al.debit) 
       ELSE 0 END AS net_credit
FROM account_move_line al
JOIN account_move am ON al.move_id = am.id
JOIN accounts ac ON al.account_id = ac.id
WHERE am.date >= '2024-01-01' AND am.date <= '2024-12-31'
  AND am.state = 'posted'
  AND ac.account_type IN ('income', 'expense')
GROUP BY ac.code, ac.name
ORDER BY ac.code;
```

**P&L Structure**:
- **Revenue**: Sales, service income, other income
- **Cost of Goods Sold**: Direct costs related to sales
- **Gross Profit**: Revenue minus COGS
- **Operating Expenses**: Salaries, rent, utilities, marketing
- **Operating Income**: Gross profit minus operating expenses
- **Other Income/Expenses**: Interest, taxes, extraordinary items
- **Net Income**: Final profit or loss

### 3. Trial Balance
```sql
SELECT 
  ac.code,
  ac.name AS account_name,
  SUM(al.debit) AS debit,
  SUM(al.credit) AS credit,
  SUM(al.debit - al.credit) AS balance,
  ac.account_type
FROM account_move_line al
JOIN account_move am ON al.move_id = am.id
JOIN accounts ac ON al.account_id = ac.id
WHERE am.date >= '2024-01-01' AND am.date <= '2024-12-31'
  AND am.state = 'posted'
GROUP BY ac.code, ac.name, ac.account_type
HAVING ABS(SUM(al.debit - al.credit)) > 0.01
ORDER BY ac.code;
```

**Trial Balance Report**:
- Lists all accounts with non-zero balances
- Shows debit and credit totals per account
- Verifies that total debits = total credits
- Used for error detection before reports

### 4. Aged Receivables
```sql
SELECT 
  p.name AS partner_name,
  p.code AS partner_code,
  aml.partner_id,
  SUM(aml.amount_residual) AS outstanding,
  SUM(CASE WHEN DATEDIFF(day, am.date, GETDATE()) <= 30 THEN aml.amount_residual ELSE 0 END) AS current,
  SUM(CASE WHEN DATEDIFF(day, am.date, GETDATE()) BETWEEN 31 AND 60 THEN aml.amount_residual ELSE 0 END) AS '31-60 days',
  SUM(CASE WHEN DATEDIFF(day, am.date, GETDATE()) BETWEEN 61 AND 90 THEN aml.amount_residual ELSE 0 END) AS '61-90 days',
  SUM(CASE WHEN DATEDIFF(day, am.date, GETDATE()) > 90 THEN aml.amount_residual ELSE 0 END) AS '90+ days'
FROM account_move_line aml
JOIN account_move am ON aml.move_id = am.id
JOIN contacts p ON aml.partner_id = p.id
WHERE am.move_type = 'invoice'
  AND am.state = 'posted'
  AND aml.partner_type = 'customer'
GROUP BY p.name, p.code, aml.partner_id
ORDER BY outstanding DESC;
```

**Aged Receivables Structure**:
- Current (0-30 days)
- 31-60 days overdue
- 61-90 days overdue
- 90+ days overdue
- Total outstanding per customer
- Priority based on aging

### 5. Aged Payables
Similar to aged receivables but for vendor/payable accounts.

### 6. Cash Flow Statement
```sql
SELECT 
  CASE 
    WHEN ac.account_type = 'income' THEN 'Operating'
    WHEN ac.account_type = 'expense' THEN 'Operating'
    WHEN ac.account_type = 'asset' THEN 'Investing'
    WHEN ac.account_type = 'liability' THEN 'Financing'
    ELSE 'Other'
  END AS cash_flow_category,
  SUM(al.amount) AS amount
FROM account_move_line al
JOIN account_move am ON al.move_id = am.id
JOIN accounts ac ON al.account_id = ac.id
WHERE am.date >= '2024-01-01' AND am.date <= '2024-12-31'
  AND am.state = 'posted'
  AND al.display_type IS NULL
GROUP BY 
  CASE 
    WHEN ac.account_type = 'income' THEN 'Operating'
    WHEN ac.account_type = 'expense' THEN 'Operating'
    WHEN ac.account_type = 'asset' THEN 'Investing'
    WHEN ac.account_type = 'liability' THEN 'Financing'
    ELSE 'Other'
  END;
```

## Report Generation Parameters

### Common Filters
- `date_from` / `date_to`: Reporting period
- `company_id`: Company isolation
- `journal_id`: Specific journals
- `account_type`: Filter account types
- `state`: draft, posted, cancelled
- `move_type`: entry, invoice, payment, receipt
- `currency`: Currency filter

### Report Options
- **Period**: Custom date range, fiscal year, calendar year
- **Comparison**: Current vs. prior period, budget vs. actual
- **Format**: PDF, Excel, HTML, CSV
- **Include**: Account codes, names, totals, percentages
- **Currency**: Single or converted currencies

## Odoo 19 Parity Features
- ✅ Balance sheet generation
- ✅ Income statement (P&L) generation
- ✅ Trial balance report
- ✅ Aged receivables report
- ✅ Aged payables report
- ✅ Cash flow statement
- ✅ Custom date range filtering
- ✅ Company-level isolation
- ✅ Multiple export formats (PDF, Excel, HTML)
- ✅ Comparison periods (current vs. prior)
- ✅ Budget vs. actual analysis
- ✅ Account type filtering
- ✅ State-filtered entries (draft/posted/cancelled)
- ✅ Move type filtering
- ✅ Currency conversion in reports
- ✅ Summary and detailed views
- ✅ Analytic account reporting
- ✅ Partner-wise reporting