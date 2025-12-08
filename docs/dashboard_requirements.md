# Requirements Document

## Introduction

This document outlines the requirements for the complete Collectly SaaS Dashboard UI, including a static header with navigation, profile management, currency selector, footer, and comprehensive dashboard layout. The system provides a professional, modern interface for managing invoices, payments, and business analytics.

## Glossary

- **Collectly**: The SaaS platform for invoice and payment management
- **Header**: Fixed navigation bar at the top of the viewport containing logo, navigation tabs, and user controls
- **Footer**: Fixed bar at the bottom of the viewport containing legal links, copyright, contact information, and social media icons
- **Sidebar**: Vertical navigation panel on the left side containing quick actions and navigation
- **Main Content Area**: Scrollable region to the right of sidebar displaying dashboard content
- **Currency Selector**: Dropdown control in main content area for selecting display currency (INR, USD, EUR, GBP)
- **Profile Icon**: Circular avatar in header that displays user information dropdown on click
- **Settings Gear**: Icon in header top-right corner that opens settings page
- **Dashboard**: Main authenticated view showing business metrics and invoice management
- **Summary Cards**: Visual cards displaying key business metrics (Outstanding, Overdue, Collected)
- **Invoice**: A billing document sent to clients requesting payment
- **Reminder**: Automated notification sent to clients about pending payments
- **Analytics**: Visual representation of business performance data
- **Quick Actions**: Sidebar buttons for common tasks (Add Invoice, Sync, Clients, Templates)

## Requirements

### Requirement 1: Static Header

**User Story:** As a user, I want a consistent navigation header across all pages, so that I can easily access different sections of the application.

#### Acceptance Criteria

1. WHEN a user views any page THEN the system SHALL display a fixed header at the top of the viewport
2. WHEN displaying the header THEN the system SHALL span the full width of the viewport from left edge to right edge
3. WHEN displaying the header THEN the system SHALL position above all other content including the sidebar
4. WHEN displaying the header THEN the system SHALL show the Collectly logo on the left side
5. WHEN displaying the header THEN the system SHALL show navigation tabs (Dashboard, Invoices, Reminders, Analytics) in the center
6. WHEN displaying the header THEN the system SHALL show a profile icon and settings gear icon on the right side
7. WHEN a user scrolls the page THEN the system SHALL keep the header fixed at the top
8. WHEN a user clicks the Collectly logo THEN the system SHALL navigate to the dashboard page
9. WHEN a user clicks a navigation tab THEN the system SHALL navigate to the corresponding page and highlight the active tab

### Requirement 2: Sidebar Navigation

**User Story:** As a user, I want quick access to common actions and navigation, so that I can efficiently manage my invoices and clients.

#### Acceptance Criteria

1. WHEN a user views any page THEN the system SHALL display a vertical sidebar on the left side of the screen
2. WHEN displaying the sidebar THEN the system SHALL position it directly below the header and above the footer
3. WHEN displaying the sidebar THEN the system SHALL show quick action buttons for "Add Invoice", "Sync", "Clients", and "Templates"
4. WHEN a user clicks "Add Invoice" THEN the system SHALL open the invoice creation modal or page
5. WHEN a user clicks "Sync" THEN the system SHALL trigger a data synchronization process
6. WHEN a user clicks "Clients" THEN the system SHALL navigate to the clients management page
7. WHEN a user clicks "Templates" THEN the system SHALL navigate to the invoice templates page
8. WHEN displaying the sidebar THEN the system SHALL highlight the active section based on the current page
9. WHEN a user views the page on mobile THEN the system SHALL collapse the sidebar into a hamburger menu
10. WHEN the sidebar is collapsed on mobile THEN the system SHALL expand it as an overlay when the hamburger menu is clicked

### Requirement 3: Profile Icon and Dropdown

**User Story:** As a user, I want to view my profile information quickly, so that I can verify my business details without navigating away.

#### Acceptance Criteria

1. WHEN a user views the header THEN the system SHALL display a circular profile icon on the right side
2. WHEN a user has no profile logo THEN the system SHALL display their business name initials in the profile icon
3. WHEN a user has uploaded a logo THEN the system SHALL display the logo image in the profile icon
4. WHEN a user clicks the profile icon THEN the system SHALL display a dropdown panel below the icon
5. WHEN displaying the profile dropdown THEN the system SHALL show the business name, email, phone number, GST number (if available), and logo preview
6. WHEN displaying the profile dropdown THEN the system SHALL include an "Edit Profile" button that navigates to the Business Profile Settings page
7. WHEN displaying the profile dropdown THEN the system SHALL include a "Logout" button
8. WHEN a user clicks outside the dropdown THEN the system SHALL close the dropdown panel

### Requirement 4: Settings Gear Icon

**User Story:** As a user, I want quick access to settings, so that I can configure my account and integrations.

#### Acceptance Criteria

1. WHEN a user views the header THEN the system SHALL display a settings gear icon fixed at the top-right corner
2. WHEN a user clicks the settings gear icon THEN the system SHALL navigate to the Settings page
3. WHEN displaying the Settings page THEN the system SHALL show tabs for Profile, Integrations, Reminders, Templates, and Billing
4. WHEN a user is on the Settings page THEN the system SHALL highlight the settings gear icon in the header
5. WHEN a user navigates between settings tabs THEN the system SHALL maintain the header and footer layout

### Requirement 5: Static Footer

**User Story:** As a user, I want consistent footer information across all pages, so that I can access legal information, contact details, and social media links.

#### Acceptance Criteria

1. WHEN a user views any page THEN the system SHALL display a fixed footer at the bottom of the viewport
2. WHEN displaying the footer THEN the system SHALL span the full width of the viewport from left edge to right edge
3. WHEN displaying the footer THEN the system SHALL position it below the sidebar and main content without overlap
4. WHEN displaying the footer THEN the system SHALL show "© 2025 Collectly" text on the left side
5. WHEN displaying the footer THEN the system SHALL show clickable links for "Privacy Policy" and "Terms of Service" in the center
6. WHEN displaying the footer THEN the system SHALL show contact information with phone icon and clickable phone number
7. WHEN displaying the footer THEN the system SHALL show email icon with clickable email address
8. WHEN displaying the footer THEN the system SHALL show social media icons for LinkedIn and Instagram on the right side
9. WHEN a user clicks the phone number THEN the system SHALL initiate a phone call using tel: protocol
10. WHEN a user clicks the email address THEN the system SHALL open the default email client using mailto: protocol
11. WHEN a user clicks the LinkedIn icon THEN the system SHALL open the Collectly LinkedIn page in a new tab
12. WHEN a user clicks the Instagram icon THEN the system SHALL open the Collectly Instagram page in a new tab
13. WHEN a user clicks "Privacy Policy" THEN the system SHALL navigate to the privacy policy page
14. WHEN a user clicks "Terms of Service" THEN the system SHALL navigate to the terms of service page
15. WHEN displaying the footer THEN the system SHALL use a minimal design with consistent background color matching the header
16. WHEN displaying on mobile THEN the system SHALL stack footer content vertically for better readability

### Requirement 6: Main Content Area and Currency Selector

**User Story:** As a user, I want a dedicated content area for viewing dashboard information, so that I can focus on my business metrics without distraction.

#### Acceptance Criteria

1. WHEN a user views the dashboard THEN the system SHALL display a main content area to the right of the sidebar
2. WHEN displaying the main content area THEN the system SHALL position it below the header and above the footer
3. WHEN the main content exceeds viewport height THEN the system SHALL make the content area scrollable
4. WHEN displaying the main content area THEN the system SHALL show a currency selector dropdown in the top-right corner
5. WHEN displaying the currency selector THEN the system SHALL show options for INR, USD, EUR, and GBP
6. WHEN a user selects a currency THEN the system SHALL apply the selection globally to all amounts in the main content
7. WHEN a user selects a currency THEN the system SHALL persist the selection in user preferences
8. WHEN a user returns to the application THEN the system SHALL load their previously selected currency
9. WHEN the currency selector is not yet configured THEN the system SHALL default to INR
10. WHEN displaying amounts THEN the system SHALL format them according to the selected currency (symbol, decimal places, thousands separator)

### Requirement 7: Dashboard Summary Cards

**User Story:** As a business owner, I want to see key financial metrics at a glance, so that I can quickly understand my business performance.

#### Acceptance Criteria

1. WHEN a user views the dashboard THEN the system SHALL display three summary cards in the top row
2. WHEN displaying summary cards THEN the system SHALL show "Outstanding" amount with unpaid invoice total
3. WHEN displaying summary cards THEN the system SHALL show "Overdue" amount with past-due invoice total
4. WHEN displaying summary cards THEN the system SHALL show "Collected This Month" amount with current month payments
5. WHEN displaying amounts in summary cards THEN the system SHALL format them according to the selected currency
6. WHEN displaying summary cards THEN the system SHALL use distinct colors (blue for Outstanding, red for Overdue, green for Collected)
7. WHEN displaying summary cards THEN the system SHALL include an icon representing each metric
8. WHEN a user clicks a summary card THEN the system SHALL navigate to a filtered view of relevant invoices

### Requirement 8: Recent Invoices Table

**User Story:** As a user, I want to see my recent invoices in a table, so that I can quickly review and manage them.

#### Acceptance Criteria

1. WHEN a user views the dashboard THEN the system SHALL display a Recent Invoices table in the middle row
2. WHEN displaying the invoices table THEN the system SHALL show columns for Client Name, Invoice Number, Amount, Due Date, and Status
3. WHEN displaying invoice amounts THEN the system SHALL format them according to the selected currency
4. WHEN displaying invoice status THEN the system SHALL use color-coded badges (green for Paid, yellow for Pending, red for Overdue)
5. WHEN displaying the invoices table THEN the system SHALL show the 10 most recent invoices
6. WHEN a user clicks an invoice row THEN the system SHALL navigate to the invoice detail page
7. WHEN no invoices exist THEN the system SHALL display a placeholder message with a "Create Invoice" button
8. WHEN displaying the table on mobile THEN the system SHALL use a responsive card layout

### Requirement 9: Upcoming Reminders Widget

**User Story:** As a user, I want to see upcoming payment reminders, so that I can track my follow-up schedule.

#### Acceptance Criteria

1. WHEN a user views the dashboard THEN the system SHALL display an Upcoming Reminders widget in the right sidebar
2. WHEN displaying the reminders widget THEN the system SHALL show the next 5 scheduled reminders
3. WHEN displaying each reminder THEN the system SHALL show the client name, reminder type, scheduled date/time, and delivery channels
4. WHEN displaying reminder channels THEN the system SHALL use icons or badges for email, SMS, WhatsApp
5. WHEN no reminders are scheduled THEN the system SHALL display a message indicating no upcoming reminders
6. WHEN a user clicks a reminder THEN the system SHALL navigate to the reminder detail page
7. WHEN displaying the widget on mobile THEN the system SHALL move it below the invoices table

### Requirement 10: Analytics Preview

**User Story:** As a business owner, I want to see analytics trends on my dashboard, so that I can understand my collection performance.

#### Acceptance Criteria

1. WHEN a user views the dashboard THEN the system SHALL display an Analytics Preview section in the bottom row
2. WHEN displaying analytics THEN the system SHALL show a collection trends chart for the last 6 months
3. WHEN displaying analytics THEN the system SHALL show an overdue aging breakdown (0-30 days, 31-60 days, 60+ days)
4. WHEN displaying chart amounts THEN the system SHALL format them according to the selected currency
5. WHEN displaying the collection trends chart THEN the system SHALL use a line or bar chart visualization
6. WHEN displaying the overdue aging THEN the system SHALL use a pie or donut chart visualization
7. WHEN a user clicks "View Full Analytics" THEN the system SHALL navigate to the Analytics page
8. WHEN insufficient data exists THEN the system SHALL display a message indicating more data is needed

### Requirement 11: Responsive Layout

**User Story:** As a mobile user, I want the dashboard to work well on my phone, so that I can manage my business on the go.

#### Acceptance Criteria

1. WHEN a user views the dashboard on a mobile device THEN the system SHALL display a responsive layout optimized for small screens
2. WHEN displaying on mobile THEN the system SHALL collapse the sidebar into a hamburger menu icon
3. WHEN displaying on mobile THEN the system SHALL expand the main content area to full width
4. WHEN displaying on mobile THEN the system SHALL stack summary cards vertically
5. WHEN displaying on mobile THEN the system SHALL convert the invoices table to a card-based layout
6. WHEN displaying on mobile THEN the system SHALL move the reminders widget below the invoices section
7. WHEN displaying on mobile THEN the system SHALL maintain the profile icon and settings gear in the header
8. WHEN a user rotates their device THEN the system SHALL adapt the layout to the new orientation
9. WHEN a user taps the hamburger menu THEN the system SHALL display the sidebar as an overlay
10. WHEN the sidebar overlay is open THEN the system SHALL dim the main content area behind it

### Requirement 12: Modular Component Architecture

**User Story:** As a developer, I want reusable modular components, so that I can maintain and extend the application efficiently.

#### Acceptance Criteria

1. WHEN implementing the dashboard THEN the system SHALL use separate reusable components for Header, Footer, Sidebar, DashboardCards, InvoiceTable, and ReminderWidget
2. WHEN creating components THEN the system SHALL maintain separation of layout logic and business logic
3. WHEN styling components THEN the system SHALL use Tailwind CSS or Shadcn UI for consistent design
4. WHEN creating the Header component THEN the system SHALL accept props for active navigation tab and user profile data
5. WHEN creating the Sidebar component THEN the system SHALL accept props for active section and quick action handlers
6. WHEN creating the DashboardCards component THEN the system SHALL accept props for metric data and currency format
7. WHEN creating the InvoiceTable component THEN the system SHALL accept props for invoice data and click handlers
8. WHEN creating the ReminderWidget component THEN the system SHALL accept props for reminder data
9. WHEN implementing components THEN the system SHALL ensure they are responsive and work on desktop and mobile
10. WHEN a component is reused THEN the system SHALL maintain consistent behavior across different pages

### Requirement 13: Design Consistency

**User Story:** As a user, I want a clean and consistent design across all pages, so that the application feels professional and easy to use.

#### Acceptance Criteria

1. WHEN displaying any page THEN the system SHALL use a consistent color palette (blue primary, white background, gray accents)
2. WHEN displaying interactive elements THEN the system SHALL use consistent hover and active states
3. WHEN displaying text THEN the system SHALL use consistent typography (font family, sizes, weights)
4. WHEN displaying spacing THEN the system SHALL use consistent padding and margins throughout
5. WHEN displaying cards and panels THEN the system SHALL use consistent border radius and shadows
6. WHEN displaying buttons THEN the system SHALL use consistent sizes and styles (primary, secondary, ghost)
7. WHEN displaying the application THEN the system SHALL follow Tailwind CSS or Shadcn UI design patterns

### Requirement 14: Accessibility

**User Story:** As a user with accessibility needs, I want the dashboard to be keyboard navigable and screen reader friendly, so that I can use the application effectively.

#### Acceptance Criteria

1. WHEN a user navigates with keyboard THEN the system SHALL provide visible focus indicators on all interactive elements
2. WHEN a user uses a screen reader THEN the system SHALL provide appropriate ARIA labels for all controls
3. WHEN displaying the currency selector THEN the system SHALL announce the selected currency to screen readers
4. WHEN displaying the profile dropdown THEN the system SHALL be keyboard accessible (Tab, Enter, Escape)
5. WHEN displaying charts and visualizations THEN the system SHALL provide text alternatives for screen readers
6. WHEN displaying color-coded information THEN the system SHALL not rely solely on color to convey meaning
7. WHEN displaying interactive elements THEN the system SHALL meet WCAG 2.1 AA contrast requirements

