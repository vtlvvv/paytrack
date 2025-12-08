# Implementation Plan

- [ ] 1. Create currency utility module
  - [ ] 1.1 Create lib/currency.ts file with utility functions
    - Define Currency type and CurrencyInfo interface
    - Create CURRENCY_MAP with symbol mappings for INR, USD, EUR, GBP
    - Implement getCurrencySymbol() function
    - Implement formatCurrencyValue() function with positioning logic
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_

  - [ ] 1.2 Write property test for currency symbol mapping
    - **Property 1: Currency Symbol Mapping**
    - **Validates: Requirements 1.1, 6.1**

  - [ ] 1.3 Write unit tests for utility functions
    - Test getCurrencySymbol() with all supported currencies
    - Test formatCurrencyValue() with various values
    - Test edge cases (null, undefined, invalid codes)
    - Test default fallback behavior
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_

- [ ] 2. Update invoice create page with currency symbols
  - [ ] 2.1 Import currency utility functions
    - Add import statement for getCurrencySymbol from lib/currency
    - _Requirements: 1.1_

  - [ ] 2.2 Add currency symbol to Rate field label
    - Update Rate field label to include currency symbol
    - Format as "Rate ({symbol})"
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_

  - [ ] 2.3 Add currency symbol display inside Rate input field
    - Add absolute positioned span with currency symbol
    - Adjust input padding to accommodate symbol
    - Style symbol with appropriate color and positioning
    - _Requirements: 1.1, 4.1, 4.3_

  - [ ] 2.4 Add currency symbol to Amount field label
    - Update Amount field label to include currency symbol
    - Format as "Amount ({symbol})"
    - _Requirements: 2.1, 2.2_

  - [ ] 2.5 Add currency symbol display inside Amount input field
    - Add absolute positioned span with currency symbol
    - Adjust input padding to accommodate symbol
    - Ensure symbol displays in read-only field
    - _Requirements: 2.1, 2.2, 2.4, 2.5_

  - [ ] 2.6 Write property test for symbol positioning
    - **Property 2: Symbol Positioning Consistency**
    - **Validates: Requirements 2.2**

  - [ ] 2.7 Write property test for multi-item consistency
    - **Property 3: Multi-Item Symbol Consistency**
    - **Validates: Requirements 2.3**

  - [ ] 2.8 Test currency change behavior
    - Verify symbols update when currency selector changes
    - Verify all line items update simultaneously
    - Verify numeric values remain unchanged
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

  - [ ] 2.9 Write property tests for currency change
    - **Property 4: Currency Change Updates Symbols**
    - **Property 5: Currency Change Preserves Values**
    - **Validates: Requirements 3.1, 3.3**

- [ ] 3. Update invoice edit page with currency symbols
  - [ ] 3.1 Apply same currency symbol changes as create page
    - Import currency utility functions
    - Add symbols to Rate and Amount field labels
    - Add symbol display inside input fields
    - _Requirements: 1.1, 2.1, 4.1, 4.3_

  - [ ] 3.2 Verify currency symbols load correctly from stored invoice
    - Test that loaded invoice currency displays correct symbols
    - Verify symbols match stored currency
    - _Requirements: 5.3_

  - [ ] 3.3 Write property test for stored currency display
    - **Property 8: Stored Currency Display**
    - **Validates: Requirements 5.3**

  - [ ] 3.4 Test currency change during edit
    - Verify symbols update when currency is changed
    - Verify numeric values are preserved
    - _Requirements: 3.1, 3.3_

- [ ] 4. Update invoice detail page with currency symbols
  - [ ] 4.1 Review current line item display implementation
    - Check how line items are currently displayed
    - Identify where to add currency symbols
    - _Requirements: 5.1, 5.2_

  - [ ] 4.2 Add currency symbols to line item display
    - Import currency utility functions
    - Display currency symbol with rate values
    - Display currency symbol with amount values
    - Ensure consistent formatting with form views
    - _Requirements: 5.1, 5.2, 5.3, 5.4_

  - [ ] 4.3 Write property test for consistent positioning
    - **Property 6: Consistent Symbol Positioning**
    - **Validates: Requirements 4.1**

  - [ ] 4.4 Write property test for consistent spacing
    - **Property 7: Consistent Symbol Spacing**
    - **Validates: Requirements 4.3**

- [ ] 5. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 6. Write integration tests for complete flows
  - Test create invoice flow with currency symbols
  - Test edit invoice flow with currency changes
  - Test detail view displays symbols correctly
  - Test multi-item invoices show consistent symbols
  - Verify symbols for all supported currencies (INR, USD, EUR, GBP)
  - _Requirements: All_

- [ ] 7. Final verification and polish
  - [ ] 7.1 Test all currency options
    - Create invoices with INR, USD, EUR, GBP
    - Verify correct symbols display for each
    - Test currency switching between all options
    - _Requirements: 1.2, 1.3, 1.4, 1.5_

  - [ ] 7.2 Verify responsive behavior
    - Test on mobile viewport
    - Test on tablet viewport
    - Test on desktop viewport
    - Verify symbol positioning remains consistent
    - _Requirements: 4.1, 4.3_

  - [ ] 7.3 Verify accessibility
    - Test with screen reader
    - Verify currency is announced with values
    - Check keyboard navigation
    - Verify color contrast for symbols
    - _Requirements: All_

  - [ ] 7.4 Cross-browser testing
    - Test in Chrome, Firefox, Safari, Edge
    - Verify currency symbols render correctly
    - Check for any display issues
    - _Requirements: All_
