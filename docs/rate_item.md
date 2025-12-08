# Implementation Plan

- [ ] 1. Update InvoiceItem type definition to support display values
  - Add optional `rateDisplay` field to InvoiceItem interface in `types/invoice.ts`
  - Ensure backward compatibility with existing invoice data
  - _Requirements: 1.1, 1.2, 1.3_

- [ ] 2. Implement rate input validation and conversion utilities
  - [ ] 2.1 Create validation function for rate input
    - Write `validateRate()` function that accepts only numeric strings
    - Return validation result with error messages
    - _Requirements: 1.5, 3.2, 3.3, 3.4_

  - [ ] 2.2 Write property test for input validation
    - **Property 3: Invalid Input Rejection**
    - **Validates: Requirements 1.5**

  - [ ] 2.3 Create conversion function from display to numeric value
    - Write function to convert string rate to integer using parseInt
    - Handle edge cases (empty string, leading zeros)
    - _Requirements: 1.3, 2.1_

  - [ ] 2.4 Write property test for string to number conversion
    - **Property 2: String to Number Conversion**
    - **Validates: Requirements 1.3**

  - [ ] 2.5 Create amount calculation function
    - Write `calculateAmount()` that multiplies numeric rate by quantity
    - Ensure correct handling of leading zero rates
    - _Requirements: 2.1, 2.5_

  - [ ] 2.6 Write property test for amount calculation
    - **Property 4: Amount Calculation Correctness**
    - **Validates: Requirements 2.1**

- [ ] 3. Update invoice create page rate input handling
  - [ ] 3.1 Modify rate input to use text type instead of number
    - Change input type from "number" to "text"
    - Remove step, min attributes that don't apply to text inputs
    - _Requirements: 1.1, 1.2_

  - [ ] 3.2 Add state management for rate display values
    - Add rateDisplay state for each line item
    - Initialize with "0" or existing value
    - _Requirements: 1.1, 1.2_

  - [ ] 3.3 Implement controlled input with validation
    - Add onChange handler that validates input before updating state
    - Reject non-numeric characters
    - Preserve leading zeros in display state
    - _Requirements: 1.1, 1.4, 1.5_

  - [ ] 3.4 Write property test for input preservation
    - **Property 1: Input Preservation**
    - **Validates: Requirements 1.1**

  - [ ] 3.5 Update amount calculation to use numeric conversion
    - Modify updateItem to convert rateDisplay to numeric value
    - Recalculate amount when rate or quantity changes
    - _Requirements: 2.1, 2.2, 2.3, 2.5_

  - [ ] 3.6 Add helper text below rate input
    - Display "Enter rate per unit (leading zeros allowed)"
    - Position below input field
    - _Requirements: 3.1, 6.4_

  - [ ] 3.7 Implement error state display
    - Add error border styling for invalid input
    - Display error message below helper text
    - Clear errors when input becomes valid
    - _Requirements: 3.2, 3.3, 3.5, 6.2, 6.3_

  - [ ] 3.8 Write property tests for error handling
    - **Property 5: Error Styling Application**
    - **Property 6: Error Message Display**
    - **Property 7: Error Clearing on Valid Input**
    - **Property 10: Valid State Styling**
    - **Validates: Requirements 3.2, 3.3, 3.5, 6.2**

  - [ ] 3.9 Update form submission to convert rates to integers
    - Convert rateDisplay to integer before saving to database
    - Ensure all line items have numeric rates
    - _Requirements: 4.1, 4.4, 4.5_

  - [ ] 3.10 Write property test for database storage conversion
    - **Property 8: Database Storage Conversion**
    - **Validates: Requirements 4.1**

- [ ] 4. Update invoice edit page rate input handling
  - [ ] 4.1 Apply same rate input modifications as create page
    - Change input type to text
    - Add rateDisplay state management
    - Implement validation and error handling
    - _Requirements: 1.1, 1.5, 3.2, 3.3, 5.2, 5.3_

  - [ ] 4.2 Initialize rate display from loaded invoice data
    - Convert stored integer rate to string for display
    - Preserve any stored display format if available
    - _Requirements: 5.2, 5.3_

  - [ ] 4.3 Ensure amount recalculation works during edit
    - Test that changing rate updates amount correctly
    - Verify leading zeros are handled properly
    - _Requirements: 2.1, 2.2, 2.3_

  - [ ] 4.4 Write property test for multiple line items
    - **Property 9: Independent Line Item Storage**
    - **Validates: Requirements 4.3**

- [ ] 5. Update invoice detail page display (if needed)
  - [ ] 5.1 Review current rate display implementation
    - Check if rates are displayed correctly from database
    - Determine if any changes needed for display
    - _Requirements: 5.1, 5.4_

  - [ ] 5.2 Update rate display if modifications required
    - Ensure rates display as stored in database
    - Consider future enhancement for display format preservation
    - _Requirements: 5.1, 5.4, 5.5_

- [ ] 6. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 7. Write integration tests for complete flows
  - Test create invoice flow with leading zero rates
  - Test edit invoice flow with rate modifications
  - Test multi-item invoice scenarios
  - Verify database storage and retrieval
  - _Requirements: All_

- [ ] 8. Final verification and cleanup
  - [ ] 8.1 Test with various rate formats
    - Test with "0", "01", "012", "090909009"
    - Verify calculations are correct
    - Verify database storage is correct
    - _Requirements: 1.2, 2.1, 4.1_

  - [ ] 8.2 Verify accessibility compliance
    - Check label associations
    - Verify error message announcements
    - Test keyboard navigation
    - _Requirements: 3.1, 3.2, 3.3, 6.4, 6.5_

  - [ ] 8.3 Cross-browser testing
    - Test in Chrome, Firefox, Safari, Edge
    - Verify input behavior is consistent
    - _Requirements: All_

  - [ ] 8.4 Review and update documentation
    - Document the leading zero feature
    - Update any user guides if needed
    - _Requirements: All_
