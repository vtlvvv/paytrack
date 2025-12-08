# Requirements Document

## Introduction

This feature enables users to enter rate values with leading zeros (e.g., `0`, `01`, `090`) in invoice line items. The system will preserve these leading zeros in the UI for display purposes while correctly converting them to numeric values for calculations. This addresses use cases where leading zeros have semantic meaning or where users need to enter rates in specific formats.

## Glossary

- **Rate Field**: The input field in invoice line items where users enter the cost per unit
- **Line Item**: A single row in an invoice containing description, quantity, rate, and amount
- **Amount**: The calculated value (Rate × Quantity) displayed in the line item
- **Invoice Form**: The user interface for creating or editing invoices
- **Leading Zero**: A zero digit that appears at the beginning of a numeric string (e.g., `01`, `090`)
- **Display Value**: The string representation of the rate as entered by the user, preserving leading zeros
- **Numeric Value**: The integer representation of the rate used for calculations, with leading zeros removed

## Requirements

### Requirement 1

**User Story:** As an invoice creator, I want to enter rate values with leading zeros, so that I can input rates in formats that have specific meaning or follow certain conventions.

#### Acceptance Criteria

1. WHEN a user types a numeric value starting with zero in the Rate Field THEN the Invoice Form SHALL accept and display the value with leading zeros preserved
2. WHEN a user enters values such as `0`, `01`, `012`, or `090909009` in the Rate Field THEN the Invoice Form SHALL store the Display Value as entered
3. WHEN the Rate Field contains a Display Value with leading zeros THEN the Invoice Form SHALL convert the value to a Numeric Value for calculation purposes
4. WHEN a user enters only numeric characters (0-9) in the Rate Field THEN the Invoice Form SHALL accept the input without modification
5. WHEN a user attempts to enter non-numeric characters in the Rate Field THEN the Invoice Form SHALL reject the input and maintain the previous valid state

### Requirement 2

**User Story:** As an invoice creator, I want the amount to calculate automatically based on rate and quantity, so that I can see the line item total without manual calculation.

#### Acceptance Criteria

1. WHEN the Rate Field or quantity field contains a valid value THEN the Invoice Form SHALL calculate Amount as Numeric Value multiplied by quantity
2. WHEN the Rate Field value changes THEN the Invoice Form SHALL update the Amount immediately
3. WHEN the quantity value changes THEN the Invoice Form SHALL update the Amount immediately
4. WHEN the Amount is calculated THEN the Invoice Form SHALL display the Amount field as read-only
5. WHEN the Rate Field contains leading zeros THEN the Invoice Form SHALL use the Numeric Value (without leading zeros) for Amount calculation

### Requirement 3

**User Story:** As an invoice creator, I want clear validation feedback on the rate field, so that I understand what input is acceptable.

#### Acceptance Criteria

1. WHEN the Rate Field receives focus THEN the Invoice Form SHALL display helper text stating "Enter rate per unit (leading zeros allowed)"
2. WHEN the Rate Field contains invalid characters THEN the Invoice Form SHALL display a red border around the input
3. WHEN the Rate Field contains invalid characters THEN the Invoice Form SHALL display an error message below the input
4. WHEN the Rate Field is empty and the user attempts to save THEN the Invoice Form SHALL display an error message indicating the field is required
5. WHEN the Rate Field contains only valid numeric characters THEN the Invoice Form SHALL remove any error styling and messages

### Requirement 4

**User Story:** As a system administrator, I want rate values stored efficiently in the database, so that the system maintains data integrity and performs calculations correctly.

#### Acceptance Criteria

1. WHEN an invoice is saved THEN the system SHALL store the rate as an INTEGER in the database with leading zeros removed
2. WHEN an invoice is retrieved from the database THEN the system SHALL convert the stored INTEGER to a Display Value for UI presentation
3. WHEN multiple Line Items exist in an invoice THEN the system SHALL store each rate value independently as an INTEGER
4. WHEN a rate value is stored THEN the system SHALL ensure the INTEGER representation is mathematically equivalent to the user input
5. WHEN the database stores a rate value THEN the system SHALL maintain precision without data loss during conversion

### Requirement 5

**User Story:** As an invoice viewer, I want to see rate values as they were entered, so that I can understand the original input format.

#### Acceptance Criteria

1. WHEN viewing an invoice detail page THEN the system SHALL display the rate with leading zeros if they were present in the original input
2. WHEN editing an existing invoice THEN the Invoice Form SHALL populate the Rate Field with the Display Value including any leading zeros
3. WHEN the Rate Field is pre-populated during edit THEN the Invoice Form SHALL allow the user to modify the value while preserving leading zero functionality
4. WHEN displaying multiple Line Items THEN the system SHALL show each rate value in its original entered format
5. WHEN an invoice is printed or exported THEN the system SHALL include rate values with their original leading zeros preserved

### Requirement 6

**User Story:** As an invoice creator, I want a consistent and intuitive UI for rate entry, so that I can efficiently create invoices without confusion.

#### Acceptance Criteria

1. WHEN the Invoice Form renders the Rate Field THEN the system SHALL use Tailwind CSS or Shadcn UI input components for consistent styling
2. WHEN the Rate Field is in a valid state THEN the system SHALL display the input with standard border styling
3. WHEN the Rate Field is in an invalid state THEN the system SHALL display the input with a red border
4. WHEN helper text is displayed THEN the system SHALL position it below the Rate Field without obscuring other content
5. WHEN error messages are displayed THEN the system SHALL position them below the helper text in a visually distinct style
