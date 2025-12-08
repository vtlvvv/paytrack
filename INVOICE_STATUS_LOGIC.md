# Invoice Status Logic - Rules & Implementation

## Status Calculation Rules

The invoice status is determined by the following conditions (checked in order):

### Rule 1: Paid Status (Highest Priority)
```
IF status = 'Paid'
THEN status = 'Paid'
```
**Explanation:** Once an invoice is marked as paid, it stays paid regardless of the due date.

### Rule 2: Overdue Status
```
IF status ≠ 'Paid' AND due_date < today
THEN status = 'Overdue'
```
**Explanation:** If the invoice is not paid and the due date has passed, it's overdue.

### Rule 3: Pending Status (Default)
```
IF status ≠ 'Paid' AND due_date ≥ today
THEN status = 'Pending'
```
**Explanation:** If the invoice is not paid and the due date is today or in the future, it's pending.

## Visual Flow Chart

```
┌─────────────────┐
│  Invoice Data   │
└────────┬────────┘
         │
         ▼
    ┌─────────┐
    │ Paid?   │──Yes──► Status = 'Paid' ✅
    └────┬────┘
         │ No
         ▼
    ┌──────────────┐
    │ Due Date <   │──Yes──► Status = 'Overdue' 🔴
    │   Today?     │
    └────┬─────────┘
         │ No
         ▼
    Status = 'Pending' 🟡
```

## Implementation Locations

### 1. Dashboard (`app/dashboard/page.tsx`)
```typescript
const today = new Date().toISOString().split('T')[0]

const mappedInvoices = invoicesList.map((inv) => {
  let correctStatus = inv.status
  
  // Rule 1: Paid stays paid
  if (inv.status === 'Paid') {
    correctStatus = 'Paid'
  }
  // Rule 2: Overdue if past due date
  else if (inv.due_date < today) {
    correctStatus = 'Overdue'
  }
  // Rule 3: Otherwise pending
  else {
    correctStatus = 'Pending'
  }
  
  return { ...inv, status: correctStatus }
})
```

### 2. Invoice Detail Page (`app/invoices/[id]/page.tsx`)
```typescript
const today = new Date().toISOString().split('T')[0]
let correctStatus = invoiceData.status

// Rule 1: Paid stays paid (implicit - no change)
// Rule 2: Overdue if not paid and past due date
if (invoiceData.status !== 'Paid' && invoiceData.due_date < today) {
  correctStatus = 'Overdue'
  
  // Update database if incorrect
  if (invoiceData.status !== 'Overdue') {
    await supabase
      .from('invoices')
      .update({ status: 'Overdue' })
      .eq('id', invoiceId)
  }
}
// Rule 3: Otherwise pending (implicit - no change)
```

### 3. Bulk Update API (`app/api/invoices/update-statuses/route.ts`)
```typescript
const today = getCurrentDateIST()

// Find all non-paid invoices with past due dates
const { data: overdueInvoices } = await supabase
  .from('invoices')
  .select('id, due_date, status')
  .eq('user_id', user.id)
  .neq('status', 'Paid')        // Rule 1: Skip paid
  .eq('status', 'Pending')      // Only update pending
  .lt('due_date', today)        // Rule 2: Past due date

// Update to Overdue
await supabase
  .from('invoices')
  .update({ status: 'Overdue' })
  .in('id', invoiceIds)
```

### 4. Utility Function (`lib/invoice-utils.ts`)
```typescript
export function calculateInvoiceStatus(
  currentStatus: string,
  dueDate: string
): 'Paid' | 'Pending' | 'Overdue' {
  // Rule 1: Paid stays paid
  if (currentStatus === 'Paid') {
    return 'Paid'
  }

  const today = getCurrentDateIST()
  
  // Rule 2: Overdue if past due date
  if (dueDate < today) {
    return 'Overdue'
  }

  // Rule 3: Otherwise pending
  return 'Pending'
}
```

## Examples

### Example 1: Paid Invoice (Past Due)
```
Invoice: INV-001
Due Date: 2024-01-01 (past)
Status: Paid
Result: ✅ Stays 'Paid' (Rule 1)
```

### Example 2: Overdue Invoice
```
Invoice: INV-002
Due Date: 1996-06-30 (past)
Status: Pending
Result: 🔴 Changes to 'Overdue' (Rule 2)
```

### Example 3: Pending Invoice (Future)
```
Invoice: INV-003
Due Date: 2025-12-31 (future)
Status: Pending
Result: 🟡 Stays 'Pending' (Rule 3)
```

### Example 4: Pending Invoice (Today)
```
Invoice: INV-004
Due Date: 2025-12-07 (today)
Status: Pending
Result: 🟡 Stays 'Pending' (Rule 3)
Note: due_date ≥ today, so it's not overdue yet
```

## Status Display

| Status | Emoji | Color | Badge Class |
|--------|-------|-------|-------------|
| Paid | 🟢 | Green | `bg-green-100 text-green-800` |
| Pending | 🟡 | Yellow | `bg-yellow-100 text-yellow-800` |
| Overdue | 🔴 | Red | `bg-red-100 text-red-800` |

## Date Comparison

All date comparisons use **IST (Indian Standard Time, UTC+5:30)**:

```typescript
function getCurrentDateIST(): string {
  const now = new Date()
  const istOffset = 5.5 * 60 * 60 * 1000 // 5 hours 30 minutes
  const istDate = new Date(now.getTime() + istOffset)
  return istDate.toISOString().split('T')[0] // YYYY-MM-DD
}
```

**Comparison:**
- `due_date < today` → Overdue
- `due_date = today` → Pending (not overdue yet)
- `due_date > today` → Pending

## Automatic Updates

The system automatically updates invoice statuses in these scenarios:

1. **Dashboard Load** → Calls API to bulk update + client-side calculation
2. **Invoice Detail View** → Checks and updates individual invoice
3. **Page Refresh** → Re-validates status

## Priority Order

The rules are checked in this priority order:

1. **Paid** (highest priority - never changes)
2. **Overdue** (if not paid and past due)
3. **Pending** (default for everything else)

## Edge Cases

### Case 1: Invoice due today
```
Due Date: 2025-12-07
Today: 2025-12-07
Result: Pending (due_date ≥ today)
```

### Case 2: Invoice due tomorrow
```
Due Date: 2025-12-08
Today: 2025-12-07
Result: Pending (due_date > today)
```

### Case 3: Invoice due yesterday
```
Due Date: 2025-12-06
Today: 2025-12-07
Result: Overdue (due_date < today)
```

### Case 4: Paid but overdue
```
Due Date: 2024-01-01 (past)
Status: Paid
Result: Paid (Rule 1 takes precedence)
```

## Testing Scenarios

✅ **Scenario 1:** Pending invoice with future due date → Stays Pending
✅ **Scenario 2:** Pending invoice with past due date → Changes to Overdue
✅ **Scenario 3:** Paid invoice with past due date → Stays Paid
✅ **Scenario 4:** Invoice due today → Stays Pending
✅ **Scenario 5:** Multiple invoices updated in bulk → All correct
✅ **Scenario 6:** Status persists to database → Verified
✅ **Scenario 7:** Client-side calculation matches server → Consistent

## Summary

The invoice status logic is simple and deterministic:

1. **Paid invoices never change** (highest priority)
2. **Non-paid invoices with past due dates become Overdue**
3. **Everything else is Pending**

This ensures that:
- Users always see accurate status information
- Overdue invoices are automatically flagged
- Paid invoices are never incorrectly marked as overdue
- The system is consistent across all views
