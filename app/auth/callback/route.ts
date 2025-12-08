import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url)
  const token_hash = requestUrl.searchParams.get('token_hash')
  const type = requestUrl.searchParams.get('type')

  if (token_hash && type) {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )

    const { error } = await supabase.auth.verifyOtp({
      type: type as any,
      token_hash,
    })

    if (!error) {
      // Get user session
      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (session?.user) {
        // Create or update user record with explicit timestamp
        const now = new Date().toISOString()
        await supabase.from('users').upsert(
          {
            id: session.user.id,
            email: session.user.email,
            onboarding_status: 'incomplete',
            updated_at: now,
          },
          {
            onConflict: 'id',
          }
        )

        // Always redirect to onboarding
        return NextResponse.redirect(new URL('/onboarding', requestUrl.origin))
      }
    }
  }

  // Redirect to login if something went wrong
  return NextResponse.redirect(
    new URL('/login?error=auth_failed', requestUrl.origin)
  )
}
