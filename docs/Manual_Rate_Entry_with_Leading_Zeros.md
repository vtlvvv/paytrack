# Design Document: Manual Rate Entry with Leading Zeros

## Overview

This feature enhances the invoice line item rate input to support leading zeros while maintaining correct calculation behavior. The design separates the display representation (string with leading zeros) from the computational representation (numeric value) to satisfy both user input flexibility and mathematical accuracy.

The implementation will modify the existing invoice forms (create and edit) to handle rate values as controlled string inputs that preserve leading zeros in the UI while converting to numbers for calculations. The database will continue to store rates as integers, with the display format reconstructed from user input patterns when needed.

## Architecture

### Component Structure

The feature will be implemented within the existing invoice form components:

- **Invoice Create Page** (`app/invoices/create/page.tsx`)
- **Invoice Edit Page** (`app/invoices/[id]/edit/page.tsx`)
- **Invoice Detail Page** (`app/invoices/[id]/page.tsx`)

### Data Flow

1. **User Input → Display State**: User types rate value → stored as string in component state
2. **Display State → Calculation**: String converted to number → multiplied by quantity → amount updated
3. **Form Submit → Database**: String converted to integer → stored in database
4. **Database → Display**: Integer retrieved → displayed as-is (or with leading zeros if metadata available)

### State Management

Each line item will maintain two representations of the rate:
- **Display Value** (string): Preserves leading zeros for UI display
- **Numeric Value** (number): Used for calculations

## Components and Interfaces

### Modified InvoiceItem Interface

```typescript
export interface InvoiceItem {
  description: string
  quantity: number
  rate: number  // Stored as number for calculations
  rateDisplay?: string  // Optional: preserves user input format
  amount: number
}
```

### Rate Input Component Logic

The rate input will use controlled component pattern:

```typescript
// State for each line item
const [rateDisplay, setRateDisplay] = useState<string>('0')

// Handler for rate input changes
const handleRateChange = (value: string) => {
  // Validate: only allow numeric characters
  if (value === '' || /^\d+$/.test(value)) {
    setRateDisplay(value)
    const numericValue = parseInt(value) || 0
    updateItem(index, 'rate', numericValue)
    // Trigger amount recalculation
  }
}
```

### Validation Logic

```typescript
const validateRate = (value: string): { valid: boolean; error?: string } => {
  if (value === '') {
    return { valid: false, error: 'Rate is required' }
  }
  if (!/^\d+$/.test(value)) {
    return { valid: false, error: 'Rate must contain only numbers' }
  }
  return { valid: true }
}
```

### Amount Calculation

```typescript
const calculateAmount = (quantity: number, rateDisplay: string): number => {
  const numericRate = parseInt(rateDisplay) || 0
  return quantity * numericRate
}
```

## Data Models

### Database Schema

No changes required to the existing schema. The `invoices` table already stores:

```sql
-- items column (JSONB)
{
  "description": "string",
  "quantity": integer,
  "rate": integer,
  "amount": integer
}
```

### Runtime Data Model

During form interaction, line items will be managed as:

```typescript
interface LineItemState {
  description: string
  quantity: number
  rateDisplay: string  // "01", "090", etc.
  rate: number         // 1, 90, etc.
  amount: number       // quantity * rate
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property 1: Input Preservation
*For any* numeric string entered in the Rate Field, the display value should exactly match the user's input including all leading zeros.
**Validates: Requirements 1.1**

### Property 2: String to Number Conversion
*For any* valid numeric string in the Rate Field, converting it to a Numeric Value should produce the mathematically equivalent integer.
**Validates: Requirements 1.3**

### Property 3: Invalid Input Rejection
*For any* string containing non-numeric characters, the Rate Field should reject the input and maintain the previous valid state.
**Validates: Requirements 1.5**

### Property 4: Amount Calculation Correctness
*For any* valid rate display string and quantity value, the calculated amount should equal the numeric conversion of the rate multiplied by the quantity.
**Validates: Requirements 2.1**

### Property 5: Error Styling Application
*For any* invalid input in the Rate Field, the system should apply error styling (red border) to the input element.
**Validates: Requirements 3.2**

### Property 6: Error Message Display
*For any* invalid input in the Rate Field, the system should display an appropriate error message below the input.
**Validates: Requirements 3.3**

### Property 7: Error Clearing on Valid Input
*For any* transition from invalid to valid input, the system should remove all error styling and error messages.
**Validates: Requirements 3.5**

### Property 8: Database Storage Conversion
*For any* rate display value being saved, the database should store the integer representation with leading zeros removed while preserving the numeric value.
**Validates: Requirements 4.1**

### Property 9: Independent Line Item Storage
*For any* invoice with multiple line items, each line item's rate should be stored independently in the database.
**Validates: Requirements 4.3**

### Property 10: Valid State Styling
*For any* valid input in the Rate Field, the system should display standard border styling without error classes.
**Validates: Requirements 6.2**

## Error Handling

### Input Validation Errors

1. **Empty Input**: Display "Rate is required" when field is empty on save attempt
2. **Non-Numeric Characters**: Display "Rate must contain only numbers (0-9)" and reject input
3. **Invalid State**: Maintain previous valid value when invalid input is attempted

### Calculation Errors

1. **NaN Handling**: If conversion fails, default to 0 for calculations
2. **Overflow**: JavaScript number limits apply (safe integer range)

### Database Errors

1. **Save Failure**: Display error message and maintain form state
2. **Retrieval Failure**: Show loading error and provide retry option

### Error Recovery

- All validation errors are recoverable by correcting the input
- Form state is preserved during validation failures
- Users can cancel and discard changes at any time

## Testing Strategy

### Unit Testing

The implementation will include unit tests for:

1. **Validation Functions**
   - Test `validateRate()` with valid inputs (numeric strings)
   - Test `validateRate()` with invalid inputs (non-numeric, empty)
   - Test edge cases (single zero, multiple leading zeros)

2. **Conversion Functions**
   - Test `parseInt()` conversion with leading zeros
   - Test numeric value extraction from display strings
   - Test edge cases (empty string, "0", "00000")

3. **Calculation Functions**
   - Test `calculateAmount()` with various rate and quantity combinations
   - Test with leading zero rates
   - Test with zero values

4. **Component Behavior**
   - Test rate input onChange handler
   - Test amount field updates on rate/quantity changes
   - Test error state management

### Property-Based Testing

The implementation will use **fast-check** (JavaScript/TypeScript property-based testing library) to verify correctness properties. Each property-based test will run a minimum of 100 iterations.

Property-based tests will be tagged with comments referencing the design document:

1. **Property 1: Input Preservation**
   - **Feature: manual-rate-entry, Property 1: Input Preservation**
   - Generate random numeric strings with leading zeros
   - Verify display value matches input exactly

2. **Property 2: String to Number Conversion**
   - **Feature: manual-rate-entry, Property 2: String to Number Conversion**
   - Generate random numeric strings
   - Verify parseInt conversion produces correct numeric value

3. **Property 3: Invalid Input Rejection**
   - **Feature: manual-rate-entry, Property 3: Invalid Input Rejection**
   - Generate random strings with non-numeric characters
   - Verify input is rejected and previous state maintained

4. **Property 4: Amount Calculation Correctness**
   - **Feature: manual-rate-entry, Property 4: Amount Calculation Correctness**
   - Generate random rate strings and quantities
   - Verify amount = parseInt(rate) * quantity

5. **Property 5: Error Styling Application**
   - **Feature: manual-rate-entry, Property 5: Error Styling Application**
   - Generate invalid inputs
   - Verify error styling is applied

6. **Property 6: Error Message Display**
   - **Feature: manual-rate-entry, Property 6: Error Message Display**
   - Generate invalid inputs
   - Verify error message is displayed

7. **Property 7: Error Clearing on Valid Input**
   - **Feature: manual-rate-entry, Property 7: Error Clearing on Valid Input**
   - Generate valid inputs after invalid ones
   - Verify errors are cleared

8. **Property 8: Database Storage Conversion**
   - **Feature: manual-rate-entry, Property 8: Database Storage Conversion**
   - Generate random rate display values
   - Verify stored value equals parseInt(display value)

9. **Property 9: Independent Line Item Storage**
   - **Feature: manual-rate-entry, Property 9: Independent Line Item Storage**
   - Generate multiple line items with different rates
   - Verify each is stored independently

10. **Property 10: Valid State Styling**
    - **Feature: manual-rate-entry, Property 10: Valid State Styling**
    - Generate valid inputs
    - Verify no error styling is present

### Integration Testing

Integration tests will verify:

1. **Form Submission Flow**
   - Create invoice with leading zero rates
   - Verify database storage
   - Retrieve and verify display

2. **Edit Flow**
   - Load existing invoice
   - Modify rate with leading zeros
   - Save and verify changes

3. **Multi-Item Scenarios**
   - Create invoice with multiple line items
   - Each with different rate formats
   - Verify all are handled correctly

## Implementation Notes

### Key Considerations

1. **Input Type**: Use `type="text"` instead of `type="number"` to preserve leading zeros in the input field
2. **Controlled Component**: Maintain rate as string in component state for display
3. **Calculation Timing**: Recalculate amount on every rate or quantity change
4. **Validation Timing**: Validate on change and on blur
5. **Database Compatibility**: Ensure integer storage matches existing schema

### Browser Compatibility

- Standard HTML5 input handling (all modern browsers)
- JavaScript parseInt() (universal support)
- No special polyfills required

### Performance Considerations

- Validation is synchronous and fast (regex test)
- Calculation is simple arithmetic (no performance impact)
- No debouncing needed for input handling

### Accessibility

- Proper label association with `htmlFor`
- Error messages linked with `aria-describedby`
- Helper text provides guidance
- Keyboard navigation fully supported
- Screen reader friendly error announcements

## Migration Strategy

### Phase 1: Update Form Components
- Modify rate input to use text type
- Add display value state management
- Implement validation logic
- Update calculation logic

### Phase 2: Update Database Interaction
- Ensure integer conversion on save
- Test with existing data
- Verify backward compatibility

### Phase 3: Update Display Components
- Modify invoice detail page if needed
- Ensure consistent display across views

### Rollback Plan

If issues arise:
1. Revert to previous input type="number" implementation
2. Database schema unchanged, so no data migration needed
3. Existing invoices remain unaffected

## Future Enhancements

Potential future improvements:

1. **Display Format Persistence**: Store original display format in metadata to preserve exact user input across sessions
2. **Format Templates**: Allow users to define rate format templates (e.g., always 3 digits)
3. **Bulk Edit**: Apply leading zero format to multiple line items at once
4. **Export Options**: Choose whether to include leading zeros in exports
5. **Validation Rules**: Configurable validation (e.g., minimum digits, maximum value)
