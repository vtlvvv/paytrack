import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    '⚠️ Supabase credentials missing!\n\n' +
    'Please create a .env.local file with:\n' +
    'NEXT_PUBLIC_SUPABASE_URL=your-project-url\n' +
    'NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key\n\n' +
    'Get credentials from: https://app.supabase.com/project/_/settings/api\n' +
    'See SUPABASE_SETUP.md for detailed instructions.'
  )
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
