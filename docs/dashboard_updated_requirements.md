# Requirements Document

## Introduction

This document outlines the requirements for enhancing the Collectly dashboard with actionable features to improve usability, engagement, and onboarding experience for freelancers and SMBs managing invoices and payments.

## Glossary

- **Dashboard**: The main authenticated view showing business metrics and invoice management tools
- **Invoice**: A billing document sent to clients requesting payment
- **Reminder**: An automated or manual notification sent to clients about pending payments
- **Payment Gateway**: Third-party service (Razorpay/Stripe/UPI) for processing payments
- **Activity Feed**: Chronological list of user actions and system events
- **Onboarding Nudge**: Contextual prompt guiding new users through initial setup

## Requirements

### Requirement 1

**User Story:** As a freelancer, I want quick access to invoice actions, so that I can efficiently manage my billing workflow.

#### Acceptance Criteria

1. WHEN a user views the dashboard THEN the system SHALL display action buttons for "Create Invoice", "Send Reminder", and "Mark as Paid"
2. WHEN a user clicks "Create Invoice" THEN the system SHALL open a modal or redirect to the invoice creation flow
3. WHEN a user clicks "Send Reminder" THEN the system SHALL display a list of unpaid invoices to select from
4. WHEN a user clicks "Mark as Paid" THEN the system SHALL display a list of pending invoices to mark as paid
5. WHEN a user completes an action THEN the system SHALL update the dashboard metrics immediately

### Requirement 2

**User Story:** As a business owner, I want to see quick statistics about my invoicing activity, so that I can understand my business performance at a glance.

#### Acceptance Criteria

1. WHEN a user views the dashboard THEN the system SHALL display a card showing "Invoices Sent This Month" with the count
2. WHEN a user views the dashboard THEN the system SHALL display a card showing "Top Paying Clients" with client names and amounts
3. WHEN a user views the dashboard THEN the system SHALL display a card showing "Avg. Payment Time" in days
4. WHEN a user hovers over quick stats THEN the system SHALL display additional details in a tooltip
5. WHEN quick stats data is unavailable THEN the system SHALL display placeholder text indicating no data

### Requirement 3

**User Story:** As a freelancer, I want to automate payment reminders, so that I don't have to manually follow up with clients.

#### Acceptance Criteria

1. WHEN a user views reminder settings THEN the system SHALL display a toggle for "Auto-send reminders"
2. WHEN a user enables auto-reminders THEN the system SHALL display a schedule input for recurring frequency
3. WHEN a user sets reminder frequency THEN the system SHALL validate the input is a positive number
4. WHEN a user saves reminder settings THEN the system SHALL persist the configuration to the database
5. WHEN an invoice becomes overdue THEN the system SHALL automatically send reminders based on the configured schedule

### Requirement 4

**User Story:** As a user, I want to see recent activity on my dashboard, so that I can track what actions have been taken.

#### Acceptance Criteria

1. WHEN a user views the dashboard THEN the system SHALL display a recent activity feed with the last 10 actions
2. WHEN displaying activity entries THEN the system SHALL show an icon, description, and timestamp for each entry
3. WHEN an invoice is sent THEN the system SHALL add an entry to the activity feed
4. WHEN a reminder is triggered THEN the system SHALL add an entry to the activity feed
5. WHEN a payment is received THEN the system SHALL add an entry to the activity feed

### Requirement 5

**User Story:** As a new user, I want guided onboarding prompts, so that I can quickly set up my account and start using the platform.

#### Acceptance Criteria

1. WHEN a user has no invoices THEN the system SHALL display a "Get Started" card with a setup checklist
2. WHEN displaying the checklist THEN the system SHALL show items for "Add business info", "Create first invoice", and "Connect payment method"
3. WHEN a user completes a checklist item THEN the system SHALL mark it as complete with a checkmark
4. WHEN all checklist items are complete THEN the system SHALL hide the onboarding card
5. WHEN a user clicks a checklist item THEN the system SHALL navigate to the relevant setup page

### Requirement 6

**User Story:** As a business owner, I want to know my payment integration status, so that I can ensure clients can pay me.

#### Acceptance Criteria

1. WHEN a payment gateway is not connected THEN the system SHALL display a warning badge or alert
2. WHEN displaying the payment status alert THEN the system SHALL include a "Connect Now" call-to-action button
3. WHEN a user clicks "Connect Now" THEN the system SHALL redirect to the payment gateway setup page
4. WHEN a payment gateway is connected THEN the system SHALL display a success badge
5. WHEN multiple payment methods are available THEN the system SHALL show the status of each method

### Requirement 7

**User Story:** As a mobile user, I want the dashboard to work well on my phone, so that I can manage invoices on the go.

#### Acceptance Criteria

1. WHEN a user views the dashboard on a mobile device THEN the system SHALL display a responsive layout optimized for small screens
2. WHEN displaying on mobile THEN the system SHALL use collapsible sections for detailed information
3. WHEN displaying action buttons on mobile THEN the system SHALL use sticky positioning for easy access
4. WHEN displaying tables on mobile THEN the system SHALL use horizontal scrolling or card-based layouts
5. WHEN a user rotates their device THEN the system SHALL adapt the layout to the new orientation
