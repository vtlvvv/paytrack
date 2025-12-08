# Requirements Document

## Introduction

This feature enhances invoice line items to display currency symbols alongside rate and amount values. Currently, the invoice form has a currency selector, but the line item fields (Rate and Amount) do not show the selected currency symbol. This enhancement will provide visual clarity about which currency is being used for each line item value.

## Glossary

- **Line Item**: A single row in an invoice containing description, quantity, rate, and amount
- **Rate Field**: The input field showing the cost per unit for a line item
- **Amount Field**: The calculated field showing the total cost (quantity × rate) for a line item
- **Currency Symbol**: The visual representation of a currency (₹, $, €, £)
- **Invoice Form**: The user interface for creating or editing invoices
- **Currency Selector**: The dropdown field where users select the invoice currency
- **Display Format**: The visual presentation of numeric values with currency symbols

## Requirements

### Requirement 1

**User Story:** As an invoice creator, I want to see currency symbols next to rate values in line items, so that I can clearly understand which currency I am working with.

#### Acceptance Criteria

1. WHEN a user views a line item Rate Field THEN the Invoice Form SHALL display the currency symbol corresponding to the selected invoice currency
2. WHEN the invoice currency is INR THEN the Invoice Form SHALL display "₹" next to the Rate Field
3. WHEN the invoice currency is USD THEN the Invoice Form SHALL display "$" next to the Rate Field
4. WHEN the invoice currency is EUR THEN the Invoice Form SHALL display "€" next to the Rate Field
5. WHEN the invoice currency is GBP THEN the Invoice Form SHALL display "£" next to the Rate Field

### Requirement 2

**User Story:** As an invoice creator, I want to see currency symbols next to amount values in line items, so that I can clearly see the total cost in the correct currency.

#### Acceptance Criteria

1. WHEN a user views a line item Amount Field THEN the Invoice Form SHALL display the currency symbol corresponding to the selected invoice currency
2. WHEN the Amount Field displays a calculated value THEN the Invoice Form SHALL show the currency symbol before or after the numeric value
3. WHEN multiple line items exist THEN the Invoice Form SHALL display the same currency symbol for all line items based on the selected invoice currency
4. WHEN the Amount Field is read-only THEN the Invoice Form SHALL still display the currency symbol alongside the value
5. WHEN the amount is zero THEN the Invoice Form SHALL display the currency symbol with the zero value

### Requirement 3

**User Story:** As an invoice creator, I want the currency symbols to update automatically when I change the invoice currency, so that the line items always reflect the correct currency.

#### Acceptance Criteria

1. WHEN a user changes the invoice currency selection THEN the Invoice Form SHALL update all line item currency symbols immediately
2. WHEN the currency changes from INR to USD THEN the Invoice Form SHALL replace all "₹" symbols with "$" symbols in line items
3. WHEN the currency changes THEN the Invoice Form SHALL maintain all numeric values without modification
4. WHEN multiple line items exist THEN the Invoice Form SHALL update currency symbols for all line items simultaneously
5. WHEN the currency changes THEN the Invoice Form SHALL not trigger recalculation of amounts

### Requirement 4

**User Story:** As an invoice creator, I want consistent currency symbol placement across all line items, so that the interface is easy to read and professional.

#### Acceptance Criteria

1. WHEN displaying currency symbols in Rate Fields THEN the Invoice Form SHALL position them consistently (either before or after the value)
2. WHEN displaying currency symbols in Amount Fields THEN the Invoice Form SHALL position them consistently (either before or after the value)
3. WHEN displaying currency symbols THEN the Invoice Form SHALL use consistent spacing between the symbol and the numeric value
4. WHEN multiple line items are displayed THEN the Invoice Form SHALL align currency symbols vertically for visual consistency
5. WHEN the form is responsive THEN the Invoice Form SHALL maintain currency symbol positioning across different screen sizes

### Requirement 5

**User Story:** As an invoice viewer, I want to see currency symbols in the invoice detail view, so that I can understand the currency used for each line item.

#### Acceptance Criteria

1. WHEN viewing an invoice detail page THEN the system SHALL display currency symbols next to rate values in line items
2. WHEN viewing an invoice detail page THEN the system SHALL display currency symbols next to amount values in line items
3. WHEN viewing line items THEN the system SHALL use the currency stored with the invoice
4. WHEN displaying multiple line items THEN the system SHALL show the same currency symbol for all items
5. WHEN printing or exporting an invoice THEN the system SHALL include currency symbols in the line item display

### Requirement 6

**User Story:** As a developer, I want a reusable currency formatting utility, so that currency display is consistent across the application.

#### Acceptance Criteria

1. WHEN formatting a currency value THEN the system SHALL provide a utility function that accepts a currency code and returns the corresponding symbol
2. WHEN the utility function receives "INR" THEN the system SHALL return "₹"
3. WHEN the utility function receives "USD" THEN the system SHALL return "$"
4. WHEN the utility function receives "EUR" THEN the system SHALL return "€"
5. WHEN the utility function receives "GBP" THEN the system SHALL return "£"
