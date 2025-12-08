# Collected This Month - Timezone Fix

## Issue
The "Collected This Month" metric on the dashboard was showing ₹0.00 even though payments were recorded in the current month (December 2025). The issue was caused by timezone mismatch between the client-side date calculations and the database timestamps.

## Root Cause
The dashboard was calculating the first day of the month using the browser's local timezone, but the database stores timestamps in UTC. This caused a mismatch when querying payments for the current month.

For example:
- Browser in IST (UTC+5:30): December 1, 2025 00:00:00 IST
- Converted to UTC: November 30, 2025 18:30:00 UTC
- This would miss payments made on December 1st in IST

## Solution
Updated the dashboard query to properly convert dates to IST (Indian Standard Time, UTC+5:30) before querying the database:

1. Calculate the current date in IST by adding the IST offset (5.5 hours)
2. Use UTC methods to get the first day of the month in IST
3. Query the database using these properly converted timestamps

## Files Changed
- `app/dashboard/page.tsx` - Updated the payment query logic to use IST timezone

## Testing
1. Ensure the migration `010_add_paid_at_to_payments.sql` has been run
2. Mark an invoice as paid in the current month
3. Verify the "Collected This Month" metric updates correctly on the dashboard
4. Test across month boundaries to ensure proper calculation

## Migration Required
Make sure to run the migration file:
```sql
supabase/migrations/010_add_paid_at_to_payments.sql
```

This migration adds the `paid_at` column to the payments table and migrates existing data.
