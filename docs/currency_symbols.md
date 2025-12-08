# Design Document: Currency Symbols in Line Items

## Overview

This feature adds visual currency indicators to invoice line item fields by displaying currency symbols (₹, $, €, £) alongside rate and amount values. The implementation will create a reusable currency utility function and update the invoice form components to dynamically display symbols based on the selected invoice currency.

The design focuses on minimal changes to existing components while ensuring consistent currency display across create, edit, and detail views.

## Architecture

### Component Structure

The feature will enhance existing components:

- **Invoice Create Page** (`app/invoices/create/page.tsx`)
- **Invoice Edit Page** (`app/invoices/[id]/edit/page.tsx`)
- **Invoice Detail Page** (`app/invoices/[id]/page.tsx`)

### Utility Layer

A new currency utility module will provide:

- Currency symbol mapping
- Formatting functions
- Consistent symbol placement logic

### Data Flow

1. **User selects currency** → Currency state updates
2. **Currency state changes** → Line items re-render with new symbols
3. **Line item renders** → Utility function provides appropriate symbol
4. **Symbol displays** → Positioned consistently with numeric values

## Components and Interfaces

### Currency Utility Module

Create a new utility file: `lib/currency.ts`

```typescript
export type Currency = 'INR' | 'USD' | 'EUR' | 'GBP'

export interface CurrencyInfo {
  code: Currency
  symbol: string
  name: string
  position: 'before' | 'after'
}

export const CURRENCY_MAP: Record<Currency, CurrencyInfo> = {
  INR: { code: 'INR', symbol: '₹', name: 'Indian Rupee', position: 'before' },
  USD: { code: 'USD', symbol: '$', name: 'US Dollar', position: 'before' },
  EUR: { code: 'EUR', symbol: '€', name: 'Euro', position: 'before' },
  GBP: { code: 'GBP', symbol: '£', name: 'British Pound', position: 'before' },
}

export function getCurrencySymbol(currency: Currency): string {
  return CURRENCY_MAP[currency]?.symbol || '$'
}

export function formatCurrencyValue(
  value: number | string,
  currency: Currency,
  includeSymbol: boolean = true
): string {
  if (!includeSymbol) return String(value)
  
  const info = CURRENCY_MAP[currency]
  const symbol = info.symbol
  const numValue = String(value)
  
  return info.position === 'before' 
    ? `${symbol}${numValue}` 
    : `${numValue}${symbol}`
}
```

### Line Item Display Component

The line item rate and amount fields will be enhanced with currency symbols:

```typescript
// In the line items section
<div className="col-span-4 md:col-span-2">
  <label className="block text-xs font-medium text-gray-700 mb-1">
    Rate ({getCurrencySymbol(currency)})
  </label>
  <div className="relative">
    <span className="absolute left-3 top-2 text-gray-500">
      {getCurrencySymbol(currency)}
    </span>
    <input
      type="text"
      value={item.rateDisplay || item.rate}
      className="w-full pl-8 px-3 py-2 border border-gray-300 rounded-md"
      placeholder="250"
    />
  </div>
</div>

<div className="col-span-3 md:col-span-2">
  <label className="block text-xs font-medium text-gray-700 mb-1">
    Amount ({getCurrencySymbol(currency)})
  </label>
  <div className="relative">
    <span className="absolute left-3 top-2 text-gray-500">
      {getCurrencySymbol(currency)}
    </span>
    <input
      type="number"
      value={item.amount}
      readOnly
      className="w-full pl-8 px-3 py-2 border border-gray-300 rounded-md bg-gray-100"
    />
  </div>
</div>
```

## Data Models

No changes to database schema or data models required. The feature only affects UI presentation.

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property 1: Currency Symbol Mapping
*For any* valid currency code, the utility function should return the correct currency symbol.
**Validates: Requirements 1.1, 6.1**

### Property 2: Symbol Positioning Consistency
*For any* currency value displayed, the symbol should be positioned according to the currency's convention (before or after the value).
**Validates: Requirements 2.2**

### Property 3: Multi-Item Symbol Consistency
*For any* invoice with multiple line items, all line items should display the same currency symbol based on the selected invoice currency.
**Validates: Requirements 2.3**

### Property 4: Currency Change Updates Symbols
*For any* currency selection change, all line item currency symbols should update to match the new currency immediately.
**Validates: Requirements 3.1**

### Property 5: Currency Change Preserves Values
*For any* currency change, all numeric values (rates and amounts) should remain unchanged.
**Validates: Requirements 3.3**

### Property 6: Consistent Symbol Positioning
*For any* currency, the symbol position should be consistent across all rate and amount fields.
**Validates: Requirements 4.1**

### Property 7: Consistent Symbol Spacing
*For any* displayed currency value, the spacing between the symbol and numeric value should be consistent.
**Validates: Requirements 4.3**

### Property 8: Stored Currency Display
*For any* invoice loaded from storage, the displayed currency symbols should match the currency stored with the invoice.
**Validates: Requirements 5.3**

## Error Handling

### Invalid Currency Codes

1. **Unknown Currency**: If an invalid currency code is provided, default to USD ($)
2. **Null/Undefined Currency**: If currency is not set, default to INR (₹)
3. **Type Errors**: Validate currency type before processing

### Display Errors

1. **Missing Symbol**: If symbol cannot be determined, show currency code in parentheses
2. **Rendering Issues**: Ensure symbols render correctly across browsers and devices
3. **Unicode Support**: Verify all currency symbols display properly

### State Management Errors

1. **Currency State Sync**: Ensure currency state updates propagate to all line items
2. **Re-render Issues**: Prevent unnecessary re-renders when currency doesn't change
3. **Form Validation**: Ensure currency is selected before form submission

## Testing Strategy

### Unit Testing

The implementation will include unit tests for:

1. **Currency Utility Functions**
   - Test `getCurrencySymbol()` with all supported currencies
   - Test `formatCurrencyValue()` with various values and currencies
   - Test edge cases (null, undefined, invalid currency codes)
   - Test symbol positioning logic

2. **Component Rendering**
   - Test that currency symbols render in line items
   - Test that symbols update when currency changes
   - Test that multiple line items show consistent symbols
   - Test read-only amount fields display symbols

3. **State Management**
   - Test currency state updates
   - Test line item re-rendering on currency change
   - Test that numeric values don't change when currency changes

### Property-Based Testing

The implementation will use **fast-check** (JavaScript/TypeScript property-based testing library) to verify correctness properties. Each property-based test will run a minimum of 100 iterations.

Property-based tests will be tagged with comments referencing the design document:

1. **Property 1: Currency Symbol Mapping**
   - **Feature: currency-symbols-line-items, Property 1: Currency Symbol Mapping**
   - Generate random currency codes from supported set
   - Verify correct symbol is returned for each

2. **Property 2: Symbol Positioning Consistency**
   - **Feature: currency-symbols-line-items, Property 2: Symbol Positioning Consistency**
   - Generate random currency and value combinations
   - Verify symbol position matches currency convention

3. **Property 3: Multi-Item Symbol Consistency**
   - **Feature: currency-symbols-line-items, Property 3: Multi-Item Symbol Consistency**
   - Generate random number of line items
   - Verify all show same currency symbol

4. **Property 4: Currency Change Updates Symbols**
   - **Feature: currency-symbols-line-items, Property 4: Currency Change Updates Symbols**
   - Generate random currency changes
   - Verify all symbols update correctly

5. **Property 5: Currency Change Preserves Values**
   - **Feature: currency-symbols-line-items, Property 5: Currency Change Preserves Values**
   - Generate random currency changes with existing values
   - Verify numeric values remain unchanged

6. **Property 6: Consistent Symbol Positioning**
   - **Feature: currency-symbols-line-items, Property 6: Consistent Symbol Positioning**
   - Generate random line items
   - Verify symbol position is consistent across all fields

7. **Property 7: Consistent Symbol Spacing**
   - **Feature: currency-symbols-line-items, Property 7: Consistent Symbol Spacing**
   - Generate random currency values
   - Verify spacing is consistent

8. **Property 8: Stored Currency Display**
   - **Feature: currency-symbols-line-items, Property 8: Stored Currency Display**
   - Generate random stored invoices with currencies
   - Verify displayed symbols match stored currency

### Integration Testing

Integration tests will verify:

1. **Create Invoice Flow**
   - Select currency
   - Add line items
   - Verify symbols display correctly
   - Submit and verify storage

2. **Edit Invoice Flow**
   - Load existing invoice
   - Verify currency symbols match stored currency
   - Change currency
   - Verify symbols update
   - Save and verify

3. **Detail View Flow**
   - Load invoice detail page
   - Verify currency symbols display
   - Verify consistency across all line items

## Implementation Notes

### Key Considerations

1. **Symbol Positioning**: All supported currencies use "before" positioning (symbol before value)
2. **Spacing**: Use consistent spacing (no space between symbol and value for cleaner look)
3. **Input Fields**: Use absolute positioning for symbols to avoid input width issues
4. **Read-only Fields**: Ensure symbols display even in disabled/read-only amount fields
5. **Accessibility**: Include currency in label text for screen readers

### Browser Compatibility

- Unicode currency symbols (₹, $, €, £) are supported in all modern browsers
- No special fonts or polyfills required
- Symbols render correctly on mobile devices

### Performance Considerations

- Currency symbol lookup is O(1) using object map
- No performance impact from symbol display
- Minimal re-renders when currency changes (React optimization)

### Accessibility

- Currency symbol included in field labels
- Screen readers announce currency with values
- Sufficient color contrast for symbol visibility
- Keyboard navigation unaffected

## Visual Design

### Symbol Placement

```
Rate Field:
┌─────────────────┐
│ ₹ 250          │  ← Symbol positioned at left with padding
└─────────────────┘

Amount Field:
┌─────────────────┐
│ ₹ 2500         │  ← Symbol positioned at left with padding
└─────────────────┘
```

### Label Format

```
Rate (₹)          ← Currency symbol in label
Amount (₹)        ← Currency symbol in label
```

### Responsive Behavior

- Symbols maintain position on mobile devices
- Input padding adjusts for symbol width
- Vertical alignment preserved in grid layout

## Migration Strategy

### Phase 1: Create Currency Utility
- Create `lib/currency.ts` with utility functions
- Add unit tests for utility functions
- Verify symbol mapping for all currencies

### Phase 2: Update Invoice Forms
- Update create page with currency symbols
- Update edit page with currency symbols
- Test currency change behavior

### Phase 3: Update Detail View
- Add currency symbols to invoice detail page
- Ensure consistency with form views
- Test with existing invoices

### Rollback Plan

If issues arise:
1. Remove currency symbol display (revert to plain numbers)
2. Keep utility functions for future use
3. No database changes, so no data migration needed

## Future Enhancements

Potential future improvements:

1. **Configurable Symbol Position**: Allow users to choose symbol position (before/after)
2. **Number Formatting**: Add thousand separators based on locale
3. **Decimal Support**: If decimals are added, format with currency-specific decimal places
4. **Additional Currencies**: Extend support to more currencies
5. **Currency Conversion**: Show equivalent values in multiple currencies
6. **Custom Symbols**: Allow businesses to define custom currency symbols
