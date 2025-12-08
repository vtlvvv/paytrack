# Design Document

## Overview

The Enhanced Dashboard feature extends the existing Collectly dashboard with actionable components, quick statistics, automation controls, activity tracking, onboarding guidance, payment status monitoring, and mobile responsiveness. The design follows a modular component architecture using React, Tailwind CSS, and Supabase for data persistence.

## Architecture

### Component Hierarchy

```
Dashboard (Enhanced)
├── Sidebar (existing)
├── DashboardHeader
├── PaymentStatusAlert
├── OnboardingNudge
├── QuickActions
│   ├── CreateInvoiceButton
│   ├── SendReminderButton
│   └── MarkAsPaidButton
├── QuickStatsGrid
│   ├── InvoicesSentCard
│   ├── TopPayingClientsCard
│   └── AvgPaymentTimeCard
├── ReminderAutomation
│   ├── AutoReminderToggle
│   └── ScheduleInput
├── ActivityFeed
│   └── ActivityItem[]
├── MetricsCards (existing)
└── InvoicesTable (existing)
```

### Data Flow

1. **Dashboard loads** → Fetch user session → Load dashboard data (invoices, payments, reminders, activities)
2. **User actions** → Update Supabase → Refresh dashboard state → Update UI
3. **Automation** → Background job checks schedules → Sends reminders → Logs activity
4. **Onboarding** → Check user progress → Display relevant nudges → Update on completion

## Components and Interfaces

### 1. QuickActions Component

**Purpose:** Provides quick access to primary invoice management actions

**Props:**
```typescript
interface QuickActionsProps {
  onCreateInvoice: () => void
  onSendReminder: () => void
  onMarkAsPaid: () => void
}
```

**State:**
- Modal visibility for each action
- Selected invoices for bulk actions

### 2. QuickStatsGrid Component

**Purpose:** Displays key business metrics at a glance

**Props:**
```typescript
interface QuickStatsGridProps {
  invoicesSentThisMonth: number
  topPayingClients: Array<{ name: string; amount: number }>
  avgPaymentTime: number
}
```

**Data Structure:**
```typescript
interface QuickStats {
  invoicesSentThisMonth: number
  topPayingClients: TopClient[]
  avgPaymentTime: number // in days
}

interface TopClient {
  id: string
  name: string
  totalPaid: number
  invoiceCount: number
}
```

### 3. ReminderAutomation Component

**Purpose:** Allows users to configure automatic reminder sending

**Props:**
```typescript
interface ReminderAutomationProps {
  enabled: boolean
  frequency: number // days after due date
  onToggle: (enabled: boolean) => void
  onFrequencyChange: (days: number) => void
}
```

**State:**
- Auto-reminder enabled/disabled
- Reminder frequency (days)
- Save status

### 4. ActivityFeed Component

**Purpose:** Shows chronological list of recent actions

**Props:**
```typescript
interface ActivityFeedProps {
  activities: Activity[]
  limit?: number
}

interface Activity {
  id: string
  type: 'invoice_sent' | 'reminder_sent' | 'payment_received' | 'invoice_created'
  description: string
  timestamp: string
  metadata?: Record<string, any>
}
```

### 5. OnboardingNudge Component

**Purpose:** Guides new users through initial setup

**Props:**
```typescript
interface OnboardingNudgeProps {
  hasBusinessInfo: boolean
  hasInvoices: boolean
  hasPaymentMethod: boolean
  onDismiss: () => void
}
```

**Checklist Items:**
- Add business info (links to profile)
- Create first invoice (opens create modal)
- Connect payment method (links to settings)

### 6. PaymentStatusAlert Component

**Purpose:** Displays payment gateway connection status

**Props:**
```typescript
interface PaymentStatusAlertProps {
  isConnected: boolean
  provider?: 'razorpay' | 'stripe' | 'upi'
  onConnect: () => void
}
```

## Data Models

### Activity Log

```typescript
interface ActivityLog {
  id: string
  user_id: string
  activity_type: string
  description: string
  metadata: Record<string, any>
  created_at: string
}
```

### Reminder Settings

```typescript
interface ReminderSettings {
  id: string
  user_id: string
  auto_send_enabled: boolean
  frequency_days: number
  last_updated: string
}
```

### Dashboard Stats

```typescript
interface DashboardStats {
  invoices_sent_this_month: number
  top_paying_clients: TopClient[]
  avg_payment_time_days: number
  total_outstanding: number
  total_overdue: number
  total_collected_this_month: number
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Action button state consistency

*For any* dashboard state, when an action button is clicked, the corresponding modal or flow should open, and the dashboard should remain in a consistent state
**Validates: Requirements 1.2, 1.3, 1.4**

### Property 2: Quick stats accuracy

*For any* set of invoices and payments, the calculated quick stats (invoices sent, top clients, avg payment time) should match the actual data in the database
**Validates: Requirements 2.1, 2.2, 2.3**

### Property 3: Reminder automation persistence

*For any* reminder settings configuration, saving the settings should persist them to the database, and reloading the dashboard should display the same settings
**Validates: Requirements 3.4**

### Property 4: Activity feed ordering

*For any* set of activities, the activity feed should display them in reverse chronological order (newest first)
**Validates: Requirements 4.2**

### Property 5: Activity feed completeness

*For any* user action (invoice sent, reminder triggered, payment received), an entry should be added to the activity feed
**Validates: Requirements 4.3, 4.4, 4.5**

### Property 6: Onboarding checklist accuracy

*For any* user state, the onboarding checklist should accurately reflect completion status (business info exists, invoices exist, payment method connected)
**Validates: Requirements 5.2, 5.3**

### Property 7: Onboarding visibility

*For any* user with no invoices, the onboarding nudge should be visible; for users with invoices, it should be hidden
**Validates: Requirements 5.1, 5.4**

### Property 8: Payment status accuracy

*For any* user, the payment gateway status should accurately reflect whether a payment method is connected
**Validates: Requirements 6.1, 6.4**

### Property 9: Mobile layout adaptation

*For any* viewport width below 768px, the dashboard should render in mobile-optimized layout with collapsible sections
**Validates: Requirements 7.1, 7.2**

### Property 10: Metrics update consistency

*For any* invoice action (create, send, mark paid), the dashboard metrics should update immediately to reflect the new state
**Validates: Requirements 1.5**

## Error Handling

### User Input Validation
- Reminder frequency must be a positive integer (1-365 days)
- Invoice amounts must be positive numbers
- Client names and email addresses must be valid formats

### Network Errors
- Display toast notifications for failed API calls
- Retry logic for transient failures
- Graceful degradation when data is unavailable

### State Management Errors
- Optimistic UI updates with rollback on failure
- Loading states for async operations
- Error boundaries for component failures

## Testing Strategy

### Unit Testing
- Test individual components in isolation
- Mock Supabase client for data operations
- Test state management and event handlers
- Validate prop types and default values

### Property-Based Testing
- Use `fast-check` library for JavaScript/TypeScript
- Generate random dashboard states and verify properties hold
- Test edge cases (empty data, large datasets, boundary values)
- Each property test should run minimum 100 iterations

### Integration Testing
- Test component interactions and data flow
- Verify API routes return correct data formats
- Test authentication and authorization
- Validate database queries and mutations

### Mobile Testing
- Test responsive breakpoints (320px, 768px, 1024px)
- Verify touch interactions work correctly
- Test orientation changes
- Validate accessibility on mobile devices

## API Routes

### GET /api/dashboard/stats
Returns quick statistics for the dashboard

**Response:**
```typescript
{
  invoicesSentThisMonth: number
  topPayingClients: TopClient[]
  avgPaymentTimeDays: number
}
```

### GET /api/dashboard/activities
Returns recent activity feed

**Query Params:**
- `limit`: number (default: 10)

**Response:**
```typescript
{
  activities: Activity[]
}
```

### POST /api/dashboard/activities
Creates a new activity log entry

**Body:**
```typescript
{
  activityType: string
  description: string
  metadata?: Record<string, any>
}
```

### GET /api/reminders/settings
Returns user's reminder automation settings

**Response:**
```typescript
{
  autoSendEnabled: boolean
  frequencyDays: number
}
```

### PUT /api/reminders/settings
Updates reminder automation settings

**Body:**
```typescript
{
  autoSendEnabled: boolean
  frequencyDays: number
}
```

### POST /api/invoices/create
Creates a new invoice

**Body:**
```typescript
{
  clientName: string
  clientEmail: string
  amount: number
  dueDate: string
  items: InvoiceItem[]
}
```

### POST /api/invoices/:id/send-reminder
Sends a reminder for a specific invoice

**Response:**
```typescript
{
  success: boolean
  reminderSent: boolean
}
```

### PUT /api/invoices/:id/mark-paid
Marks an invoice as paid

**Body:**
```typescript
{
  paymentDate: string
  paymentMethod?: string
}
```

## Mobile Responsiveness Strategy

### Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Mobile Optimizations
1. **Stack layout**: Convert grid to single column
2. **Collapsible sections**: Use accordions for detailed data
3. **Sticky actions**: Float action buttons at bottom
4. **Simplified tables**: Convert to card-based layout
5. **Touch targets**: Minimum 44px tap areas
6. **Reduced motion**: Respect prefers-reduced-motion

### Component Adaptations
- QuickActions: Sticky bottom bar with icon buttons
- QuickStatsGrid: Single column stack
- ActivityFeed: Full-width cards with icons
- InvoicesTable: Horizontal scroll or card layout
- Modals: Full-screen on mobile

## Performance Considerations

### Data Loading
- Implement pagination for activity feed
- Cache dashboard stats with 5-minute TTL
- Use React Query for data fetching and caching
- Lazy load modals and heavy components

### Rendering Optimization
- Memoize expensive calculations
- Use React.memo for pure components
- Implement virtual scrolling for long lists
- Debounce search and filter inputs

### Bundle Size
- Code split by route
- Lazy load chart libraries
- Tree-shake unused utilities
- Compress images and assets

## Security Considerations

### Authentication
- Verify user session on all API routes
- Implement CSRF protection
- Use secure HTTP-only cookies

### Authorization
- Verify user owns resources before operations
- Implement Row Level Security (RLS) in Supabase
- Validate all user inputs server-side

### Data Privacy
- Encrypt sensitive data at rest
- Use HTTPS for all communications
- Implement rate limiting on API routes
- Log security events for audit

## Accessibility

### WCAG 2.1 AA Compliance
- Semantic HTML elements
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators on all interactive elements
- Color contrast ratios meet standards
- Screen reader announcements for dynamic content

### Keyboard Shortcuts
- `Ctrl/Cmd + N`: Create new invoice
- `Ctrl/Cmd + R`: Send reminder
- `Ctrl/Cmd + P`: Mark as paid
- `Esc`: Close modals

## Future Enhancements

1. **Advanced Analytics**: Charts and graphs for trends
2. **Bulk Operations**: Select multiple invoices for actions
3. **Custom Reminders**: Template editor for reminder messages
4. **Export Data**: CSV/PDF export of invoices and reports
5. **Multi-currency**: Support for international payments
6. **Recurring Invoices**: Automated invoice generation
7. **Client Portal**: Allow clients to view and pay invoices
8. **Integrations**: Connect with accounting software (QuickBooks, Xero)
