# Requirements Document

## Introduction

This document specifies the requirements for implementing smart redirect logic after user authentication. The system shall automatically route users to the appropriate destination based on their onboarding completion status, ensuring first-time users complete onboarding before accessing the main application.

## Glossary

- **User**: An authenticated individual who has successfully completed signup or login
- **Onboarding Status**: A field in the users table indicating whether a user has completed the onboarding process ("complete", "incomplete", or null)
- **Supabase Auth**: The authentication service managing user sessions and identity
- **Users Table**: The database table storing user profile information including onboarding_status
- **Redirect Logic**: The conditional routing mechanism that determines the destination page after authentication
- **Session**: An authenticated user's active connection managed by Supabase Auth

## Requirements

### Requirement 1

**User Story:** As a first-time user, I want to be automatically redirected to the onboarding wizard after signup, so that I can complete my profile setup before accessing the application.

#### Acceptance Criteria

1. WHEN a user successfully completes signup THEN the system SHALL query the users table to retrieve the user's onboarding_status
2. WHEN the onboarding_status is null or "incomplete" THEN the system SHALL redirect the user to /onboarding
3. WHEN the onboarding_status is "complete" THEN the system SHALL redirect the user to /dashboard
4. WHEN the database query fails THEN the system SHALL default to redirecting to /onboarding to ensure users complete setup

### Requirement 2

**User Story:** As a returning user, I want to be automatically redirected to the dashboard after login, so that I can immediately access the application without unnecessary steps.

#### Acceptance Criteria

1. WHEN a user successfully completes login THEN the system SHALL query the users table to retrieve the user's onboarding_status
2. WHEN the onboarding_status is "complete" THEN the system SHALL redirect the user to /dashboard
3. WHEN the onboarding_status is null or "incomplete" THEN the system SHALL redirect the user to /onboarding
4. WHEN the database query fails THEN the system SHALL default to redirecting to /onboarding to ensure users complete setup

### Requirement 3

**User Story:** As a developer, I want the redirect logic to use Supabase Auth session management, so that the system reliably determines user authentication state.

#### Acceptance Criteria

1. WHEN checking redirect destination THEN the system SHALL use Supabase Auth to verify the user is authenticated
2. WHEN a user is not authenticated THEN the system SHALL not perform any redirect logic
3. WHEN retrieving user data THEN the system SHALL use the authenticated user's ID from the Supabase session
4. WHEN the session is invalid or expired THEN the system SHALL handle the error gracefully without breaking the authentication flow

### Requirement 4

**User Story:** As a developer, I want the redirect logic to be reusable across signup and login flows, so that the codebase remains maintainable and consistent.

#### Acceptance Criteria

1. WHEN implementing redirect logic THEN the system SHALL create a shared utility function that both signup and login can use
2. WHEN the utility function is called THEN it SHALL accept the user's email or ID as a parameter
3. WHEN the utility function executes THEN it SHALL return the appropriate redirect path based on onboarding_status
4. WHEN either signup or login needs to redirect THEN they SHALL use the same shared utility function

### Requirement 5

**User Story:** As a user, I want the redirect to happen automatically after authentication, so that I experience a seamless flow without manual navigation.

#### Acceptance Criteria

1. WHEN OTP verification succeeds in signup THEN the system SHALL execute the redirect logic before showing the success message
2. WHEN OTP verification succeeds in login THEN the system SHALL execute the redirect logic before showing the success message
3. WHEN redirecting THEN the system SHALL use Next.js router.push() for client-side navigation
4. WHEN the redirect is triggered THEN the system SHALL complete within 2 seconds to maintain a responsive user experience

### Requirement 6

**User Story:** As a developer, I want proper error handling in the redirect logic, so that authentication failures don't leave users in a broken state.

#### Acceptance Criteria

1. WHEN the users table query fails THEN the system SHALL log the error for debugging purposes
2. WHEN an error occurs during redirect logic THEN the system SHALL default to redirecting to /onboarding as a safe fallback
3. WHEN the Supabase client encounters a network error THEN the system SHALL display an appropriate error message to the user
4. WHEN redirect logic fails THEN the system SHALL not prevent the user from manually navigating to other pages
