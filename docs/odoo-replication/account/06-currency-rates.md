# Accounting Module Replication: Currency Rates

## Overview
Currency Rates module for managing exchange rates between different currencies. Replicated from Odoo 19 Accounting module.

## Database Schema

### Table: `currency_rate`
- **Key Fields**: `id`, `company_id`, `currency_from`, `currency_to`, `rate`, `rate_date`, `is_official`, `created_at`, `updated_at`

**Rate Fields**:
- `currency_from`: Base currency (default: ETB - Ethiopian Birr)
- `currency_to`: Target currency (e.g., USD, EUR, KES)
- `rate`: Exchange rate (1 unit of from = rate units of to)
- `rate_date`: Effective date of this rate
- `is_official`: Whether this is an official bank rate

**Related Tables**:
- `account_move_line` - Lines with foreign currency amounts
- `account_move` - Entries in multiple currencies
- `products` - Product pricing in different currencies
- `res_partner` - Customer/vendor balances in foreign currency

## API Endpoints

### GET /api/currency_rates
List currency rates with filtering.

**Query Parameters**:
- `page` (default: 1)
- `per_page` (default: 20)
- `currency_from` - Filter by source currency
- `currency_to` - Filter by target currency
- `official` - Filter by official rate (true/false)
- `rate_date_from` - Start date filter
- `rate_date_to` - End date filter

**Response**:
```json
{
  "data": [...],
  "total": 156,
  "page": 1,
  "per_page": 20
}
```

### POST /api/currency_rates
Create a new currency rate.

**Required**: `currency_from`, `currency_to`, `rate`, `rate_date`
**Optional**: `is_official`, `description`

### GET /api/currency_rates/{id}
Get a single currency rate with inverse and change calculations.

### PUT /api/currency_rates/{id}
Update currency rate.

### DELETE /api/currency_rates/{id}
Delete currency rate (blocked if rate is used in existing entries).

## Rate Calculations

### Currency Conversion
```php
// Convert amount from source to target
$convertedAmount = $amount * $rate;

// Convert amount from target to source (inverse)
$inverseRate = 1 / $rate;
$originalAmount = $convertedAmount * $inverseRate;

// Example: ETB to USD
// Rate: 1 ETB = 0.08 USD
// 100 ETB = 100 * 0.08 = 8 USD
// 8 USD = 8 / 0.08 = 100 ETB
```

### Rate Change Percentage
```php
// Calculate percentage change between two rates
$previousRate = 0.08;
$currentRate = 0.085;
$changePercent = (($currentRate - $previousRate) / $previousRate) * 100;
// Change: 6.25%
```

### Date-Based Rate Lookup
- Find rate effective on or before a given date
- Multiple rates per currency pair (historical)
- Latest rate used if no exact match

## Currency Rate Workflow

### Rate Updates
1. Fetch latest official rates from bank or central bank
2. Create new rate record with effective date
3. Old rates retained for historical conversion
4. System uses appropriate rate based on transaction date

### Historical Conversion
When converting historical amounts:
1. Look up rate effective on transaction date
2. Apply rate to original amount
3. Result is historically accurate converted amount
4. Rate changes over time are preserved

### Rate Priority
1. Official bank rates (marked `is_official = true`)
2. Market rates from trusted sources
3. User-entered rates (marked `is_official = false`)
4. Last saved rate (fallback)

## Odoo 19 Parity Features
- ✅ Multiple currency pairs (ETB/USD, ETB/EUR, USD/EUR, etc.)
- ✅ Exchange rate with 6 decimal precision
- ✅ Official vs user-entered rate marking
- ✅ Rate effective dates for historical accuracy
- ✅ Inverse rate automatic calculation
- ✅ Rate change percentage tracking
- ✅ Date-based rate lookup for historical conversions
- ✅ Company-level isolation
- ✅ Integration with multi-currency journal entries
- ✅ Product pricing in different currencies
- ✅ Customer/vendor balance tracking in foreign currency
- ✅ Rate history and audit trail
- ✅ Rate priority and fallback logic
- ✅ Automatic rate fetching integration points