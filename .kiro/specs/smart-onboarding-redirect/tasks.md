# Implementation Plan

- [x] 1. Set up database schema and utilities


  - Add onboarding_status column to users table if not exists
  - Create database migration or setup script
  - Verify Supabase client configuration
  - _Requirements: 1.1, 2.1, 3.3_


- [ ] 2. Create redirect utility function
  - Create `lib/redirect-utils.ts` file
  - Implement `getPostAuthRedirect()` function that queries users table
  - Add error handling with fallback to /onboarding
  - Return structured RedirectDestination object
  - _Requirements: 4.1, 4.2, 4.3, 6.1, 6.2_

- [ ] 2.1 Write property test for incomplete status redirect
  - **Property 1: Incomplete status redirects to onboarding**
  - **Validates: Requirements 1.2, 2.3**

- [ ] 2.2 Write property test for complete status redirect
  - **Property 2: Complete status redirects to dashboard**
  - **Validates: Requirements 1.3, 2.2**

- [ ] 2.3 Write property test for error fallback behavior
  - **Property 3: Error fallback to onboarding**
  - **Validates: Requirements 1.4, 2.4, 6.2**

- [ ] 2.4 Write unit tests for redirect utility
  - Test null onboarding_status returns /onboarding
  - Test "incomplete" status returns /onboarding
  - Test "complete" status returns /dashboard
  - Test database error returns /onboarding fallback
  - Test invalid userId returns /onboarding fallback

  - _Requirements: 1.2, 1.3, 1.4, 6.2_

- [ ] 3. Integrate redirect logic into signup page
  - Import redirect utility function in `app/signup/page.tsx`
  - Call `getPostAuthRedirect()` after successful OTP send
  - Use returned path with `router.push()`
  - Add loading state during redirect
  - Handle errors gracefully
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 5.1, 6.3_

- [ ] 3.1 Write unit tests for signup redirect integration
  - Mock successful OTP send
  - Verify redirect utility is called with correct userId
  - Verify router.push is called with returned path

  - Test loading states
  - _Requirements: 5.1_

- [ ] 4. Integrate redirect logic into login page
  - Import redirect utility function in `app/login/page.tsx`
  - Call `getPostAuthRedirect()` after successful OTP verification
  - Use returned path with `router.push()`
  - Add loading state during redirect
  - Handle errors gracefully
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 5.2, 6.3_

- [ ] 4.1 Write unit tests for login redirect integration
  - Mock successful OTP verification
  - Verify redirect utility is called with correct userId


  - Verify router.push is called with returned path
  - Test loading states
  - _Requirements: 5.2_

- [ ] 5. Update onboarding completion handler
  - Modify `app/onboarding/page.tsx` handleFinish function
  - Add Supabase query to update onboarding_status to "complete"
  - Ensure database update completes before redirect
  - Add error handling for failed updates
  - _Requirements: 1.2, 2.3_

- [ ] 5.1 Write unit tests for onboarding completion
  - Mock database update
  - Verify onboarding_status is set to "complete"
  - Verify redirect to dashboard occurs after update
  - Test error handling for failed updates
  - _Requirements: 1.2, 2.3_

- [ ] 6. Add session validation checks
  - Verify Supabase session exists before calling redirect utility
  - Handle unauthenticated users gracefully
  - Add checks for expired or invalid sessions
  - Display appropriate error messages
  - _Requirements: 3.1, 3.2, 3.4, 6.3, 6.4_

- [ ] 6.1 Write unit tests for session validation
  - Test with no session - no redirect occurs
  - Test with expired session - error message shown
  - Test with invalid session - error handled gracefully
  - Verify app remains functional after errors
  - _Requirements: 3.2, 3.4, 6.4_

- [ ] 7. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 8. Add integration tests
  - Test end-to-end signup flow with redirect
  - Test end-to-end login flow with redirect
  - Test complete onboarding and verify dashboard access
  - Simulate database failures and verify fallback
  - _Requirements: All_
