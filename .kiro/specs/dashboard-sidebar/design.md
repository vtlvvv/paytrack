# Design Document

## Overview

The dashboard sidebar feature adds a persistent left-side navigation panel to the Collectly Dashboard. The sidebar provides quick access to user profile information and account settings, including logout functionality. The design follows a clean, modern approach that integrates seamlessly with the existing dashboard layout while maintaining responsive behavior across different screen sizes.

## Architecture

The sidebar will be implemented as a React component that wraps the existing dashboard content. The architecture follows these principles:

1. **Component-Based Structure**: The sidebar will be a separate component that can be reused across different pages if needed
2. **Data Integration**: Profile data will be fetched from Supabase user metadata and the users table
3. **State Management**: Authentication state will be managed through Supabase client
4. **Responsive Design**: The layout will adapt for mobile, tablet, and desktop screens

### Component Hierarchy

```
Dashboard Page
├── Sidebar Component
│   ├── Profile Section
│   │   ├── Business Name Display
│   │   ├── Email Display
│   │   └── Phone Display
│   └── Settings Section
│       └── Logout Button
└── Main Content (existing dashboard)
```

## Components and Interfaces

### Sidebar Component

The main sidebar component that contains profile and settings sections.

**Props:**
```typescript
interface SidebarProps {
  className?: string
}
```

**State:**
```typescript
interface SidebarState {
  userData: {
    businessName: string
    email: string
    phone: string
  } | null
  loading: boolean
  loggingOut: boolean
}
```

### Profile Section Component

Displays user business information collected during onboarding.

**Props:**
```typescript
interface ProfileSectionProps {
  businessName: string
  email: string
  phone: string
  loading: boolean
}
```

### Settings Section Component

Contains account management options including logout.

**Props:**
```typescript
interface SettingsSectionProps {
  onLogout: () => Promise<void>
  loggingOut: boolean
}
```

## Data Models

### User Profile Data

The user profile data will be fetched from the Supabase `users` table:

```typescript
interface UserProfile {
  id: string
  email: string
  business_name: string
  phone: string
  onboarding_completed: boolean
  created_at: string
  updated_at: string
}
```

### Authentication Session

Supabase session data:

```typescript
interface Session {
  user: {
    id: string
    email: string
    user_metadata: {
      business_name?: string
      phone?: string
    }
  }
  access_token: string
  refresh_token: string
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Sidebar structure consistency

*For any* authenticated user viewing the dashboard, the sidebar should be rendered in the DOM and contain both Profile and Settings sections as distinct elements.

**Validates: Requirements 1.1, 1.2**

### Property 2: Main content preservation

*For any* dashboard state, rendering the sidebar should not remove or hide the existing main dashboard content elements.

**Validates: Requirements 1.3**

### Property 3: Responsive layout adaptation

*For any* viewport width, the sidebar should adapt its layout appropriately (fixed display for desktop/tablet, collapsible for mobile).

**Validates: Requirements 1.4**

### Property 4: Profile data completeness

*For any* user with completed onboarding and non-null profile data, the Profile section should display all three fields (business name, email, phone) in the rendered output.

**Validates: Requirements 2.1, 2.2, 2.3**

### Property 5: Logout flow completion

*For any* authenticated user, clicking the logout button should trigger the Supabase signOut function and result in navigation to the /login page.

**Validates: Requirements 3.2, 3.3**

### Property 6: Logout loading feedback

*For any* logout operation in progress, the system should display a loading indicator on the logout button until the operation completes.

**Validates: Requirements 3.5**

## Error Handling

### Data Fetching Errors

- **Scenario**: User profile data cannot be fetched from Supabase
- **Handling**: Display placeholder text with a retry option
- **User Feedback**: Show a subtle error message in the profile section

### Logout Errors

- **Scenario**: Logout operation fails due to network or server issues
- **Handling**: Display error toast notification
- **User Feedback**: Keep user on the dashboard and allow retry
- **Logging**: Log error details for debugging

### Missing Profile Data

- **Scenario**: User has not completed onboarding or data is incomplete
- **Handling**: Display "Not set" or placeholder values
- **User Feedback**: Optionally provide a link to complete profile

### Session Expiration

- **Scenario**: User session expires while viewing the dashboard
- **Handling**: Automatically redirect to login page
- **User Feedback**: Show message indicating session expiration

## Testing Strategy

### Unit Tests

Unit tests will verify specific component behaviors:

1. **Sidebar Component Rendering**
   - Test that sidebar renders with correct structure
   - Test that both Profile and Settings sections are present
   - Test responsive behavior with different screen sizes

2. **Profile Data Display**
   - Test that profile data is correctly displayed when available
   - Test placeholder display when data is missing
   - Test loading state rendering

3. **Logout Functionality**
   - Test that logout button triggers the logout function
   - Test that logout function calls Supabase signOut
   - Test error handling when logout fails

### Property-Based Tests

Property-based tests will verify universal behaviors using a PBT library. We will use **fast-check** for JavaScript/TypeScript property-based testing.

**Configuration**: Each property-based test will run a minimum of 100 iterations.

**Test Annotations**: Each test will be tagged with the format: `**Feature: dashboard-sidebar, Property {number}: {property_text}**`

1. **Property Test: Sidebar Visibility**
   - Generate random authenticated user states
   - Verify sidebar is always rendered with both sections
   - **Validates Property 1**

2. **Property Test: Profile Completeness**
   - Generate random user profiles with completed onboarding
   - Verify all three fields are displayed with non-empty values
   - **Validates Property 2**

3. **Property Test: Logout Session Termination**
   - Generate random authenticated sessions
   - Verify logout always terminates session and redirects
   - **Validates Property 3**

### Integration Tests

Integration tests will verify the sidebar works correctly with the full dashboard:

1. Test sidebar integration with existing dashboard layout
2. Test data fetching from Supabase
3. Test logout flow end-to-end
4. Test responsive behavior across breakpoints

## Implementation Notes

### Responsive Design

- **Desktop (≥1024px)**: Sidebar fixed on left, width 280px
- **Tablet (768px-1023px)**: Sidebar fixed on left, width 240px
- **Mobile (<768px)**: Sidebar collapsible with hamburger menu

### Styling Approach

- Use Tailwind CSS for consistent styling
- Sidebar background: white with subtle shadow
- Section separators: light gray borders
- Hover states: light gray background on interactive elements
- Icons: Use Heroicons or similar icon library

### Data Fetching Strategy

1. Fetch user session on component mount
2. Fetch user profile data from Supabase users table
3. Cache profile data to avoid unnecessary refetches
4. Implement loading states during data fetching

### Logout Implementation

1. Call `supabase.auth.signOut()`
2. Clear any local storage or cached data
3. Redirect to `/login` using Next.js router
4. Handle errors gracefully with user feedback
