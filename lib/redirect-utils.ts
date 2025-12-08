import { supabase } from './supabase'

export interface RedirectDestination {
  path: string
  reason: 'onboarding_incomplete' | 'onboarding_complete' | 'error_fallback'
}

/**
 * Determines the appropriate redirect destination based on user's onboarding status
 * @param userId - The authenticated user's ID from Supabase Auth
 * @returns RedirectDestination object with path and reason
 */
export async function getPostAuthRedirect(userId: string): Promise<RedirectDestination> {
  try {
    // Query users table for onboarding_status
    const { data, error } = await supabase
      .from('users')
      .select('onboarding_status')
      .eq('id', userId)
      .single()

    if (error) {
      console.error('Error querying user onboarding status:', error)
      // Default to onboarding on error to ensure users complete setup
      return {
        path: '/onboarding',
        reason: 'error_fallback'
      }
    }

    // Check onboarding status
    const status = data?.onboarding_status

    if (status === 'complete') {
      return {
        path: '/dashboard',
        reason: 'onboarding_complete'
      }
    }

    // If status is null, 'incomplete', or any other value, redirect to onboarding
    return {
      path: '/onboarding',
      reason: 'onboarding_incomplete'
    }
  } catch (error) {
    console.error('Unexpected error in getPostAuthRedirect:', error)
    // Default to onboarding on any unexpected error
    return {
      path: '/onboarding',
      reason: 'error_fallback'
    }
  }
}
