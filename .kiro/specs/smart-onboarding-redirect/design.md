# Design Document: Smart Onboarding Redirect

## Overview

This design implements intelligent post-authentication routing that automatically directs users to the appropriate destination based on their onboarding completion status. The system queries the Supabase users table to determine if a user has completed onboarding and routes them accordingly: first-time users to `/onboarding` and returning users to `/dashboard`.

The solution provides a seamless user experience by eliminating manual navigation steps and ensuring all users complete their profile setup before accessing the main application.

## Architecture

### High-Level Flow

```mermaid
graph TD
    A[User Completes Auth] --> B[Get Supabase Session]
    B --> C{Session Valid?}
    C -->|No| D[Stay on Auth Page]
    C -->|Yes| E[Query Users Table]
    E --> F{Query Success?}
    F -->|No| G[Default to /onboarding]
    F -->|Yes| H{onboarding_status?}
    H -->|null or incomplete| G
    H -->|complete| I[Redirect to /dashboard]
    G --> J[User Completes Onboarding]
    J --> K[Update onboarding_status]
    K --> I
```

### Component Interaction

The system consists of three main layers:

1. **Authentication Layer**: Signup and Login pages that handle OTP verification
2. **Redirect Logic Layer**: Utility function that determines the appropriate destination
3. **Data Layer**: Supabase client for session management and database queries

## Components and Interfaces

### 1. Redirect Utility Function

**Location**: `lib/redirect-utils.ts`

```typescript
interface RedirectDestination {
  path: string
  reason: 'onboarding_incomplete' | 'onboarding_complete' | 'error_fallback'
}

async function getPostAuthRedirect(userId: string): Promise<RedirectDestination>
```

**Responsibilities**:
- Query Supabase users table for onboarding_status
- Determine redirect path based on status
- Handle errors gracefully with fallback logic
- Return structured redirect information

### 2. Signup Page Integration

**Location**: `app/signup/page.tsx`

**Changes Required**:
- Import redirect utility function
- Call utility after successful OTP send
- Use Next.js router to navigate to returned path
- Handle loading states during redirect

### 3. Login Page Integration

**Location**: `app/login/page.tsx`

**Changes Required**:
- Import redirect utility function
- Call utility after successful OTP verification
- Use Next.js router to navigate to returned path
- Handle loading states during redirect

### 4. Onboarding Completion Handler

**Location**: `app/onboarding/page.tsx`

**Changes Required**:
- Update users table with onboarding_status = 'complete' when user finishes
- Ensure database update happens before redirect to dashboard

## Data Models

### Users Table Schema

The existing Supabase `users` table should include:

```sql
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email TEXT UNIQUE NOT NULL,
  onboarding_status TEXT CHECK (onboarding_status IN ('incomplete', 'complete')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Fields**:
- `id`: UUID from Supabase Auth
- `email`: User's email address
- `onboarding_status`: Enum-like field ('incomplete', 'complete', or NULL)
- `created_at`: Timestamp of user creation
- `updated_at`: Timestamp of last update

### Redirect Destination Interface

```typescript
interface RedirectDestination {
  path: string  // '/onboarding' or '/dashboard'
  reason: 'onboarding_incomplete' | 'onboarding_complete' | 'error_fallback'
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property Reflection

After analyzing all acceptance criteria, several properties are redundant:
- Properties 1.2 and 2.3 are identical (incomplete status → /onboarding)
- Properties 1.3 and 2.2 are identical (complete status → /dashboard)
- Properties 1.4, 2.4, and 6.2 all test the same fallback behavior
- Property 4.3 is subsumed by 1.2 and 1.3

**Consolidated Properties**: We'll focus on unique, non-redundant properties that provide distinct validation value.

### Property 1: Incomplete status redirects to onboarding

*For any* user with onboarding_status that is null or "incomplete", the redirect utility function should return the path "/onboarding"

**Validates: Requirements 1.2, 2.3**

### Property 2: Complete status redirects to dashboard

*For any* user with onboarding_status set to "complete", the redirect utility function should return the path "/dashboard"

**Validates: Requirements 1.3, 2.2**

### Property 3: Error fallback to onboarding

*For any* database query failure or error during redirect logic, the system should default to returning the path "/onboarding" as a safe fallback

**Validates: Requirements 1.4, 2.4, 6.2**

## Error Handling

### Database Query Failures

**Strategy**: Fail-safe approach with default to onboarding
- Catch all database errors
- Log error details for debugging
- Return `/onboarding` as default path
- Prevent application crashes

**Implementation**:
```typescript
try {
  const { data, error } = await supabase
    .from('users')
    .select('onboarding_status')
    .eq('id', userId)
    .single()
  
  if (error) throw error
  // Process data...
} catch (error) {
  console.error('Redirect query failed:', error)
  return { path: '/onboarding', reason: 'error_fallback' }
}
```

### Session Validation Errors

**Strategy**: Graceful degradation
- Check for valid session before querying database
- Handle expired or invalid tokens
- Don't block user from manual navigation
- Display user-friendly error messages

**Error States**:
1. **No Session**: Don't execute redirect logic
2. **Expired Session**: Show re-authentication prompt
3. **Network Error**: Display retry option with fallback to onboarding

### Invalid Data States

**Strategy**: Defensive programming
- Handle missing user records
- Treat null onboarding_status as incomplete
- Validate data types before processing
- Use TypeScript for compile-time safety

## Testing Strategy

### Unit Testing

**Framework**: Jest with React Testing Library

**Test Coverage**:
1. **Redirect Utility Function**:
   - Test with null onboarding_status → returns /onboarding
   - Test with "incomplete" status → returns /onboarding
   - Test with "complete" status → returns /dashboard
   - Test with database error → returns /onboarding
   - Test with invalid userId → returns /onboarding

2. **Signup Page Integration**:
   - Mock successful OTP send
   - Verify redirect utility is called
   - Verify router.push is called with correct path
   - Test loading states during redirect

3. **Login Page Integration**:
   - Mock successful OTP verification
   - Verify redirect utility is called
   - Verify router.push is called with correct path
   - Test loading states during redirect

4. **Onboarding Completion**:
   - Mock database update
   - Verify onboarding_status is set to "complete"
   - Verify redirect to dashboard occurs

### Property-Based Testing

**Framework**: fast-check (JavaScript/TypeScript property-based testing library)

**Property Tests**:

1. **Property 1: Incomplete Status Redirect**
   - Generate random user objects with null or "incomplete" status
   - Verify redirect path is always "/onboarding"
   - Run 100+ iterations with varied data

2. **Property 2: Complete Status Redirect**
   - Generate random user objects with "complete" status
   - Verify redirect path is always "/dashboard"
   - Run 100+ iterations with varied data

3. **Property 3: Error Fallback**
   - Simulate various error conditions (network, database, invalid data)
   - Verify system always returns "/onboarding" as fallback
   - Verify no exceptions are thrown
   - Run 100+ iterations with different error types

**Generator Strategy**:
```typescript
// Example generator for user onboarding status
const onboardingStatusArbitrary = fc.oneof(
  fc.constant(null),
  fc.constant('incomplete'),
  fc.constant('complete')
)

const userArbitrary = fc.record({
  id: fc.uuid(),
  email: fc.emailAddress(),
  onboarding_status: onboardingStatusArbitrary
})
```

### Integration Testing

**Scenarios**:
1. End-to-end signup flow with redirect
2. End-to-end login flow with redirect
3. Complete onboarding and verify dashboard access
4. Simulate database failures and verify fallback

### Manual Testing Checklist

- [ ] New user signs up → redirected to /onboarding
- [ ] User completes onboarding → redirected to /dashboard
- [ ] Returning user logs in → redirected to /dashboard
- [ ] User with incomplete onboarding logs in → redirected to /onboarding
- [ ] Database error occurs → user redirected to /onboarding
- [ ] Network error occurs → appropriate error message shown
- [ ] User can manually navigate after redirect failure

## Implementation Notes

### Database Setup

Ensure the users table has the onboarding_status column:

```sql
-- Add column if it doesn't exist
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS onboarding_status TEXT 
CHECK (onboarding_status IN ('incomplete', 'complete'));

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_users_onboarding_status 
ON users(onboarding_status);
```

### Environment Considerations

- **Development**: Use test Supabase project with sample data
- **Production**: Ensure proper error logging and monitoring
- **Testing**: Mock Supabase client for unit tests

### Performance Considerations

- Query is lightweight (single row, indexed column)
- Expected response time: < 100ms
- Caching not required due to infrequent queries
- No impact on page load performance

### Security Considerations

- Always verify user session before querying database
- Use Row Level Security (RLS) policies in Supabase
- Never expose user IDs in client-side code
- Validate all user inputs before database operations

### Accessibility

- Provide loading indicators during redirect
- Ensure keyboard navigation works during transitions
- Screen readers should announce navigation changes
- Maintain focus management during redirects

## Future Enhancements

1. **Analytics Integration**: Track onboarding completion rates
2. **Progressive Onboarding**: Allow partial completion with resume capability
3. **A/B Testing**: Test different onboarding flows
4. **Personalization**: Customize redirect based on user type or preferences
5. **Onboarding Skip**: Allow advanced users to skip certain steps
