# Implementation Plan

- [ ] 1. Set up database schema and API routes
  - Create activity_logs table in Supabase
  - Create reminder_settings table in Supabase
  - Add indexes for performance optimization
  - _Requirements: 3.4, 4.1_

- [ ] 2. Implement QuickActions component
  - Create QuickActions component with three action buttons
  - Implement button styling with Tailwind CSS
  - Add click handlers for each action
  - _Requirements: 1.1, 1.2, 1.3, 1.4_

- [ ] 3. Create invoice action modals
- [ ] 3.1 Implement CreateInvoiceModal component
  - Create modal with form fields (client, amount, due date, items)
  - Add form validation
  - Implement submit handler to create invoice
  - _Requirements: 1.2_

- [ ] 3.2 Implement SendReminderModal component
  - Create modal showing list of unpaid invoices
  - Add selection checkboxes
  - Implement send reminder functionality
  - _Requirements: 1.3_

- [ ] 3.3 Implement MarkAsPaidModal component
  - Create modal showing list of pending invoices
  - Add payment date and method inputs
  - Implement mark as paid functionality
  - _Requirements: 1.4_

- [ ] 4. Build QuickStatsGrid component
- [ ] 4.1 Create QuickStatsGrid layout
  - Implement responsive grid layout
  - Create stat card component template
  - Add loading states
  - _Requirements: 2.1, 2.2, 2.3_

- [ ] 4.2 Implement InvoicesSentCard
  - Fetch and display invoices sent this month count
  - Add tooltip with additional details
  - Handle empty state
  - _Requirements: 2.1_

- [ ] 4.3 Implement TopPayingClientsCard
  - Fetch and display top 3 paying clients
  - Show client names and total amounts
  - Add bar chart visualization
  - _Requirements: 2.2_

- [ ] 4.4 Implement AvgPaymentTimeCard
  - Calculate average payment time from invoice data
  - Display in days with trend indicator
  - Add tooltip explaining calculation
  - _Requirements: 2.3_

- [ ] 5. Create API route for dashboard stats
  - Implement GET /api/dashboard/stats endpoint
  - Query invoices and payments from Supabase
  - Calculate statistics (invoices sent, top clients, avg time)
  - Return formatted response
  - _Requirements: 2.1, 2.2, 2.3_

- [ ] 6. Implement ReminderAutomation component
- [ ] 6.1 Create ReminderAutomation UI
  - Build toggle switch for auto-send reminders
  - Add frequency input field (days)
  - Implement save button with loading state
  - _Requirements: 3.1, 3.2_

- [ ] 6.2 Add reminder settings validation
  - Validate frequency is positive integer (1-365)
  - Show error messages for invalid inputs
  - Disable save button when invalid
  - _Requirements: 3.3_

- [ ] 6.3 Implement reminder settings persistence
  - Create GET /api/reminders/settings endpoint
  - Create PUT /api/reminders/settings endpoint
  - Save settings to reminder_settings table
  - _Requirements: 3.4_

- [ ] 7. Build ActivityFeed component
- [ ] 7.1 Create ActivityFeed layout
  - Implement scrollable feed container
  - Create ActivityItem component with icon, description, timestamp
  - Add empty state message
  - _Requirements: 4.1, 4.2_

- [ ] 7.2 Implement activity logging
  - Create POST /api/dashboard/activities endpoint
  - Log invoice sent events
  - Log reminder triggered events
  - Log payment received events
  - _Requirements: 4.3, 4.4, 4.5_

- [ ] 7.3 Fetch and display activities
  - Create GET /api/dashboard/activities endpoint
  - Query activity_logs table ordered by timestamp DESC
  - Limit to 10 most recent activities
  - Display in ActivityFeed component
  - _Requirements: 4.1, 4.2_

- [ ] 8. Create OnboardingNudge component
- [ ] 8.1 Implement onboarding checklist UI
  - Create "Get Started" card with checklist
  - Add checkmark icons for completed items
  - Implement dismiss button
  - _Requirements: 5.1, 5.2_

- [ ] 8.2 Check onboarding completion status
  - Query user profile for business info
  - Query invoices table for user's invoices
  - Check payment gateway connection status
  - Update checklist item states
  - _Requirements: 5.3_

- [ ] 8.3 Add checklist item navigation
  - Link "Add business info" to profile page
  - Link "Create first invoice" to create modal
  - Link "Connect payment method" to settings
  - _Requirements: 5.5_

- [ ] 8.4 Implement onboarding visibility logic
  - Show card only when user has no invoices
  - Hide card when all items complete or dismissed
  - Persist dismissal state to user preferences
  - _Requirements: 5.1, 5.4_

- [ ] 9. Build PaymentStatusAlert component
- [ ] 9.1 Create payment status alert UI
  - Implement warning banner for disconnected state
  - Add success badge for connected state
  - Include "Connect Now" CTA button
  - _Requirements: 6.1, 6.2_

- [ ] 9.2 Check payment gateway status
  - Query user's payment gateway settings
  - Determine if Razorpay/Stripe/UPI is connected
  - Display appropriate status
  - _Requirements: 6.4_

- [ ] 9.3 Implement connect payment flow
  - Add click handler for "Connect Now" button
  - Redirect to payment gateway setup page
  - Pass return URL for redirect after setup
  - _Requirements: 6.3_

- [ ] 10. Implement mobile responsiveness
- [ ] 10.1 Add responsive breakpoints
  - Configure Tailwind breakpoints (sm, md, lg)
  - Apply mobile-first styling approach
  - Test at 320px, 768px, 1024px widths
  - _Requirements: 7.1_

- [ ] 10.2 Create collapsible sections for mobile
  - Implement accordion component for detailed data
  - Add expand/collapse animations
  - Ensure touch-friendly tap targets (44px min)
  - _Requirements: 7.2_

- [ ] 10.3 Implement sticky action buttons
  - Position QuickActions as sticky bottom bar on mobile
  - Use icon-only buttons to save space
  - Add floating action button (FAB) pattern
  - _Requirements: 7.3_

- [ ] 10.4 Optimize tables for mobile
  - Convert InvoicesTable to card layout on mobile
  - Implement horizontal scroll for wide tables
  - Add swipe gestures for actions
  - _Requirements: 7.4_

- [ ] 11. Update main Dashboard page
  - Import and integrate all new components
  - Arrange components in optimal layout
  - Implement data fetching and state management
  - Add loading states for async operations
  - _Requirements: 1.1, 2.1, 3.1, 4.1, 5.1, 6.1_

- [ ] 12. Implement invoice creation API
  - Create POST /api/invoices/create endpoint
  - Validate invoice data (client, amount, due date)
  - Insert invoice into Supabase invoices table
  - Log activity to activity_logs table
  - Return created invoice
  - _Requirements: 1.2, 1.5_

- [ ] 13. Implement send reminder API
  - Create POST /api/invoices/:id/send-reminder endpoint
  - Fetch invoice details from database
  - Send reminder email/SMS to client
  - Log activity to activity_logs table
  - Update reminder sent timestamp
  - _Requirements: 1.3, 1.5_

- [ ] 14. Implement mark as paid API
  - Create PUT /api/invoices/:id/mark-paid endpoint
  - Update invoice status to 'Paid'
  - Record payment date and method
  - Log activity to activity_logs table
  - Update dashboard metrics
  - _Requirements: 1.4, 1.5_

- [ ] 15. Add real-time updates
  - Implement Supabase real-time subscriptions
  - Listen for invoice changes
  - Listen for payment changes
  - Update dashboard state automatically
  - _Requirements: 1.5_

- [ ] 16. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 17. Implement error handling
  - Add try-catch blocks to all API routes
  - Display toast notifications for errors
  - Implement retry logic for failed requests
  - Add error boundaries for component failures
  - _Requirements: All_

- [ ] 18. Add loading states
  - Implement skeleton loaders for components
  - Add spinner for async operations
  - Show progress indicators for long operations
  - Disable buttons during loading
  - _Requirements: All_

- [ ] 19. Optimize performance
  - Implement React Query for data caching
  - Add pagination to activity feed
  - Memoize expensive calculations
  - Lazy load modals and heavy components
  - _Requirements: All_

- [ ] 20. Final testing and polish
  - Test all user flows end-to-end
  - Verify mobile responsiveness on real devices
  - Check accessibility with screen reader
  - Fix any visual bugs or inconsistencies
  - _Requirements: All_
