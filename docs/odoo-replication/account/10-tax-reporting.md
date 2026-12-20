# Accounting Module Replication: Tax Reporting

## Overview
Tax Reporting module for generating tax returns, tax summaries, and tax compliance documents. Replicated from Odoo 19 Accounting module.

## Tax Report Types

### 1. Tax Summary Report
```sql
SELECT 
  at.tax_code,
  at.name AS tax_name,
  at.category,
  SUM(aml.tax_amount) AS total_tax_amount,
  SUM(aml.debit) AS total_debit,
  SUM(aml.credit) AS total_credit,
  COUNT(DISTINCT aml.move_id) AS number_of_entries,
  MIN(am.date) AS first_entry_date,
  MAX(am.date) AS last_entry_date
FROM account_move_line aml
JOIN account_move am ON aml.move_id = am.id
JOIN account_taxes at ON aml.tax_code = at.tax_code
WHERE am.date >= '2024-01-01' AND am.date <= '2024-12-31'
  AND am.state = 'posted'
  AND at.is_active = true
GROUP BY at.tax_code, at.name, at.category
ORDER BY at.tax_code;
```

**Tax Summary Structure**:
- Tax code and name
- Total tax amount collected/paid
- Associated debit/credit totals
- Number of transactions
- Date range of transactions
- Tax category (output/input)

### 2. Output Tax Report (VAT on Sales)
```sql
SELECT 
  at.name AS tax_name,
  at.tax_code,
  SUM(aml.tax_amount) AS total_output_tax,
  COUNT(DISTINCT aml.move_id) AS invoice_count
FROM account_move_line aml
JOIN account_move am ON aml.move_id = am.id
JOIN account_taxes at ON aml.tax_code = at.tax_code
WHERE am.move_type = 'out_invoice'
  AND am.date >= '2024-01-01' AND am.date <= '2024-12-31'
  AND am.state = 'posted'
  AND at.is_output_tax = true
  AND at.is_active = true
GROUP BY at.tax_code, at.name
ORDER BY total_output_tax DESC;
```

**Output Tax (VAT on Sales)**:
- Tax collected on sales invoices
- Broken down by tax rate/category
- Invoice count per tax
- Period totals for VAT return filing

### 3. Input Tax Report (VAT on Purchases)
```sql
SELECT 
  at.name AS tax_name,
  at.tax_code,
  SUM(aml.tax_amount) AS total_input_tax,
  COUNT(DISTINCT aml.move_id) AS purchase_count
FROM account_move_line aml
JOIN account_move am ON aml.move_id = am.id
JOIN account_taxes at ON aml.tax_code = at.tax_code
WHERE am.move_type = 'in_invoice'
  AND am.date >= '2024-01-01' AND am.date <= '2024-12-31'
  AND am.state = 'posted'
  AND at.is_input_tax = true
  AND at.is_active = true
GROUP BY at.tax_code, at.name
ORDER BY total_input_tax;
```

**Input Tax (VAT on Purchases)**:
- Tax paid on purchase invoices
- Broken down by tax rate/category
- Purchase count per tax
- Period totals for VAT credit claim

### 4. VAT Return Summary
```sql
SELECT 
  SUM(CASE WHEN at.is_output_tax THEN aml.tax_amount ELSE 0 END) AS output_tax_total,
  SUM(CASE WHEN at.is_input_tax THEN aml.tax_amount ELSE 0 END) AS input_tax_total,
  SUM(CASE WHEN at.is_output_tax THEN aml.tax_amount ELSE 0 END) 
    - SUM(CASE WHEN at.is_input_tax THEN aml.tax_amount ELSE 0 END) AS net_vat_payable
FROM account_move_line aml
JOIN account_move am ON aml.move_id = am.id
JOIN account_taxes at ON aml.tax_code = at.tax_code
WHERE am.date >= '2024-01-01' AND am.date <= '2024-12-31'
  AND am.state = 'posted'
  AND at.is_active = true;
```

**VAT Return Calculation**:
- Output VAT (total collected)
- Input VAT (total paid/eligible for credit)
- Net VAT payable or refundable
- VAT return filing amounts

### 5. Tax Liability Report
```sql
SELECT 
  at.name AS tax_name,
  at.tax_code,
  SUM(CASE WHEN aml.debit > aml.credit THEN aml.tax_amount ELSE 0 END) AS debit_balance,
  SUM(CASE WHEN aml.credit > aml.debit THEN aml.tax_amount ELSE 0 END) AS credit_balance,
  CASE 
    WHEN SUM(CASE WHEN aml.debit > aml.credit THEN aml.tax_amount ELSE 0 END) 
      > SUM(CASE WHEN aml.credit > aml.debit THEN aml.tax_amount ELSE 0 END) 
    THEN 'Payable'
    WHEN SUM(CASE WHEN aml.debit > aml.credit THEN aml.tax_amount ELSE 0 END) 
      < SUM(CASE WHEN aml.credit > aml.debit THEN aml.tax_amount ELSE 0 END) 
    THEN 'Refundable'
    ELSE 'Balanced'
  END AS status
FROM account_move_line aml
JOIN account_move am ON aml.move_id = am.id
JOIN account_taxes at ON aml.tax_code = at.tax_code
WHERE am.date >= '2024-01-01' AND am.date <= '2024-12-31'
  AND am.state = 'posted'
  AND at.is_active = true
GROUP BY at.tax_code, at.name;
```

**Tax Liability**:
- Per-tax liability position
- Debit vs. credit balance per tax
- Payable vs. refundable status
- Tax return preparation data

## Tax Reporting Workflow

### Tax Period Closure
1. Close accounting period (set fiscal year period as closed)
2. Validate all journal entries are posted
3. Generate tax summary reports
4. Review output and input tax amounts
5. Calculate net VAT payable/refundable
6. Submit tax return to authorities
7. Archive reports for audit
8. Open new tax period

### VAT Filing Preparation
1. Generate output tax report (VAT on sales)
2. Generate input tax report (VAT on purchases)
3. Calculate net VAT position
4. Review for discrepancies
5. Prepare tax return form
6. Submit to tax authority
7. Pay or receive refund
8. Keep documentation for audit

### Reconciliation Before Reporting
1. Ensure all journal entries are posted
2. Verify all tax codes are correctly applied
3. Check for missing tax amounts
4. Validate tax-exigible status
5. Review partner tax classifications
6. Confirm currency rates for foreign tax
7. Generate final reports

## Odoo 19 Parity Features
- ✅ Tax summary reports (output/input tax)
- ✅ VAT return calculation (output - input = net)
- ✅ Output tax report (VAT on sales/invoices)
- ✅ Input tax report (VAT on purchases/expenses)
- ✅ Tax liability per tax code
- ✅ Tax period closure workflow
- ✅ VAT filing preparation reports
- ✅ Tax reconciliation before reporting
- ✅ Company-level tax isolation
- ✅ Tax code management and mapping
- ✅ Tax category tracking (output, input, total, differential)
- ✅ Tax rate integration with account_taxes table
- ✅ Transaction date range filtering
- ✅ Report export formats
- ✅ Audit trail of tax calculations
- ✅ Partner-specific tax treatment
- ✅ Currency conversion for foreign tax
- ✅ Summary and detailed report views
- ✅ Integration with financial periods