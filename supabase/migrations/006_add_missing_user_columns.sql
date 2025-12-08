-- Add missing columns to users table for onboarding wizard
-- This migration ensures all required columns exist

-- Add razorpay_connected column
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'users' AND column_name = 'razorpay_connected'
  ) THEN
    ALTER TABLE users ADD COLUMN razorpay_connected BOOLEAN DEFAULT FALSE;
  END IF;
END $$;

-- Add razorpay_api_key column
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'users' AND column_name = 'razorpay_api_key'
  ) THEN
    ALTER TABLE users ADD COLUMN razorpay_api_key TEXT;
  END IF;
END $$;

-- Add razorpay_secret column
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'users' AND column_name = 'razorpay_secret'
  ) THEN
    ALTER TABLE users ADD COLUMN razorpay_secret TEXT;
  END IF;
END $$;

-- Add reminder_enabled column
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'users' AND column_name = 'reminder_enabled'
  ) THEN
    ALTER TABLE users ADD COLUMN reminder_enabled BOOLEAN DEFAULT FALSE;
  END IF;
END $$;

-- Add reminder_time column
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'users' AND column_name = 'reminder_time'
  ) THEN
    ALTER TABLE users ADD COLUMN reminder_time TEXT DEFAULT '10:00';
  END IF;
END $$;

-- Add comments to document the columns
COMMENT ON COLUMN users.razorpay_connected IS 'Whether Razorpay payment gateway is connected';
COMMENT ON COLUMN users.razorpay_api_key IS 'Razorpay API key (encrypted in production)';
COMMENT ON COLUMN users.razorpay_secret IS 'Razorpay secret key (encrypted in production)';
COMMENT ON COLUMN users.reminder_enabled IS 'Whether automatic payment reminders are enabled';
COMMENT ON COLUMN users.reminder_time IS 'Time of day to send reminders (HH:MM format)';
