# Magic Link Authentication Guide

## Overview

The authentication system now uses **Supabase Magic Link** - a passwordless authentication method where users receive a secure link via email to sign in. No passwords needed!

## ✨ What is Magic Link?

Magic Link is a passwordless authentication method where:
1. User enters their email
2. System sends a secure, one-time link to their email
3. User clicks the link
4. User is automatically signed in

**Benefits:**
- 🔒 More secure (no passwords to steal)
- 🎯 Better UX (no password to remember)
- ⚡ Faster signup/login process
- 📧 Email verification built-in

## 🎯 User Flows

### New User Signup

```
1. Visit /signup
2. Enter email
3. Click "Send Magic Link"
4. Check email inbox
5. Click magic link in email
6. Redirected to /onboarding
7. Click "Go to Dashboard"
8. Redirected to /dashboard
```

### Returning User Login

```
1. Visit /login
2. Enter email
3. Click "Send Magic Link"
4. Check email inbox
5. Click magic link in email
6. Automatically redirected to /dashboard (if onboarding complete)
   OR redirected to /onboarding (if incomplete)
```

## 📁 Files Structure

### Pages

**`app/signup/page.tsx`**
- Simple email input form
- Sends magic link via `supabase.auth.signInWithOtp()`
- Redirects to `/onboarding` after email verification
- Clean, modern UI with success/error states

**`app/login/page.tsx`**
- Simple email input form
- Sends magic link via `supabase.auth.signInWithOtp()`
- Redirects to `/dashboard` after email verification
- Same UI as signup for consistency

**`app/onboarding/page.tsx`**
- Simplified welcome screen
- Single "Go to Dashboard" button
- Updates `onboarding_status` to 'complete'
- No complex wizard - just a welcome message

**`app/auth/callback/route.ts`**
- Handles magic link verification
- Checks if user exists in database
- Creates user record for new users
- Smart redirect based on onboarding status:
  - New user → `/onboarding`
  - Incomplete onboarding → `/onboarding`
  - Complete onboarding → `/dashboard`

## 🔧 Configuration

### Supabase Setup

1. **Enable Email Auth in Supabase Dashboard:**
   - Go to Authentication → Providers
   - Enable "Email" provider
   - Configure email templates (optional)

2. **Set Redirect URL:**
   - Go to Authentication → URL Configuration
   - Add redirect URL: `http://localhost:3000/auth/callback`
   - For production: `https://yourdomain.com/auth/callback`

3. **Email Templates (Optional):**
   - Go to Authentication → Email Templates
   - Customize "Magic Link" template
   - Add your branding

### Environment Variables

Ensure `.env.local` has:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## 🎨 UI Features

### Signup Page
- Email input with validation
- "Send Magic Link" button
- Loading state with spinner
- Success message: "Check your email!"
- Error handling with user-friendly messages
- Info box explaining magic link
- Link to login page

### Login Page
- Identical to signup page
- Different redirect destination
- Link to signup page

### Onboarding Page
- Welcome message
- Gradient icon with checkmark
- Single "Go to Dashboard" button
- Automatic user record creation/update

## 🔐 Security Features

✅ **No Password Storage**: No passwords to leak or hack
✅ **One-Time Links**: Each link works only once
✅ **Time-Limited**: Links expire after a set time
✅ **Email Verification**: Confirms user owns the email
✅ **Secure Tokens**: Cryptographically secure tokens
✅ **Row Level Security**: Database access controlled by RLS

## 🧪 Testing

### Test Case 1: New User Signup

1. Go to `http://localhost:3000/signup`
2. Enter email: `test@example.com`
3. Click "Send Magic Link"
4. **Expected**: Success message appears
5. Check email inbox
6. Click magic link
7. **Expected**: Redirected to `/onboarding`
8. Click "Go to Dashboard"
9. **Expected**: Redirected to `/dashboard`

### Test Case 2: Returning User Login

1. Go to `http://localhost:3000/login`
2. Enter email: `test@example.com` (same as before)
3. Click "Send Magic Link"
4. Check email inbox
5. Click magic link
6. **Expected**: Redirected directly to `/dashboard`

### Test Case 3: Incomplete Onboarding

1. Sign up but don't click "Go to Dashboard"
2. Close browser
3. Go to `/login` and enter email
4. Click magic link in email
5. **Expected**: Redirected to `/onboarding` to complete setup

### Test Case 4: Invalid Email

1. Go to `/signup`
2. Enter invalid email: `notanemail`
3. **Expected**: Button disabled, no submission

### Test Case 5: Email Not Received

**Troubleshooting:**
- Check spam folder
- Verify email provider allows emails from Supabase
- Check Supabase logs in dashboard
- Ensure email provider is configured in Supabase

## 🔄 How It Works

### Magic Link Flow

```mermaid
sequenceDiagram
    User->>Signup Page: Enter email
    Signup Page->>Supabase: signInWithOtp(email)
    Supabase->>Email Service: Send magic link
    Email Service->>User: Email with link
    User->>Magic Link: Click link
    Magic Link->>Callback Route: Verify token
    Callback Route->>Supabase: verifyOtp(token)
    Supabase->>Callback Route: Session created
    Callback Route->>Database: Check/create user
    Callback Route->>User: Redirect to onboarding/dashboard
```

### Smart Redirect Logic

The callback route checks:

1. **Is user new?**
   - Yes → Create user record → Redirect to `/onboarding`
   - No → Check onboarding status

2. **Is onboarding complete?**
   - Yes → Redirect to `/dashboard`
   - No → Redirect to `/onboarding`

## 📧 Email Configuration

### Development

By default, Supabase sends emails in development. Check your inbox (and spam folder).

### Production

For production, configure a custom SMTP provider:

1. Go to Supabase Dashboard → Project Settings → Auth
2. Scroll to "SMTP Settings"
3. Configure your email provider (SendGrid, Mailgun, etc.)
4. Test email delivery

### Email Template Customization

Customize the magic link email:

1. Go to Authentication → Email Templates
2. Select "Magic Link"
3. Edit HTML template
4. Add your logo and branding
5. Save changes

## 🐛 Troubleshooting

### Issue: Magic link not working

**Solutions:**
- Check that redirect URL is configured in Supabase
- Verify `app/auth/callback/route.ts` exists
- Check browser console for errors
- Ensure Supabase credentials are correct

### Issue: Email not received

**Solutions:**
- Check spam folder
- Verify email in Supabase Auth dashboard
- Check Supabase logs for email errors
- Test with different email provider

### Issue: Redirected to wrong page

**Solutions:**
- Check `onboarding_status` in database
- Verify callback route logic
- Check browser console for errors
- Clear browser cache and cookies

### Issue: "Auth failed" error

**Solutions:**
- Link may have expired (request new one)
- Link may have been used already
- Check Supabase Auth logs
- Verify token_hash in URL

## 🚀 Deployment

### Vercel/Netlify

1. Add environment variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-key
   ```

2. Add redirect URL in Supabase:
   ```
   https://yourdomain.com/auth/callback
   ```

3. Deploy and test

### Custom Domain

Update redirect URLs in:
- Supabase Dashboard → Authentication → URL Configuration
- Add: `https://yourdomain.com/auth/callback`

## 📊 Database Schema

The system uses the `users` table:

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email TEXT UNIQUE NOT NULL,
  onboarding_status TEXT CHECK (onboarding_status IN ('incomplete', 'complete')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

Run the migration:
```bash
supabase db push
```

Or manually execute `supabase/migrations/002_add_onboarding_status.sql`

## 🎯 Next Steps

1. ✅ Configure Supabase email settings
2. ✅ Add redirect URL to Supabase
3. ✅ Run database migration
4. ✅ Test signup flow
5. ✅ Test login flow
6. ✅ Customize email templates (optional)
7. ✅ Deploy to production

## 💡 Tips

- **Email Deliverability**: Use a custom SMTP provider in production
- **Branding**: Customize email templates with your logo
- **Rate Limiting**: Supabase has built-in rate limiting
- **Link Expiry**: Links expire after 1 hour by default
- **Security**: Magic links are more secure than passwords

## 🔗 Resources

- [Supabase Magic Link Docs](https://supabase.com/docs/guides/auth/auth-magic-link)
- [Email Templates](https://supabase.com/docs/guides/auth/auth-email-templates)
- [SMTP Configuration](https://supabase.com/docs/guides/auth/auth-smtp)

## ✅ Summary

You now have a complete passwordless authentication system with:
- ✨ Magic link signup
- ✨ Magic link login
- ✨ Smart onboarding redirect
- ✨ Simple onboarding page
- ✨ Automatic user management
- ✨ Clean, modern UI

No passwords, no complexity, just email and go! 🚀
