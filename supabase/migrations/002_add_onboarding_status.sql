-- Add onboarding_status column to users table
-- This migration adds support for tracking user onboarding completion

-- Create users table if it doesn't exist
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add onboarding_status column if it doesn't exist
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'users' AND column_name = 'onboarding_status'
  ) THEN
    ALTER TABLE users 
    ADD COLUMN onboarding_status TEXT 
    CHECK (onboarding_status IN ('incomplete', 'complete'));
  END IF;
END $$;

-- Create index for faster queries on onboarding_status
CREATE INDEX IF NOT EXISTS idx_users_onboarding_status 
ON users(onboarding_status);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Create policy to allow users to read their own data
CREATE POLICY IF NOT EXISTS "Users can read own data"
ON users FOR SELECT
USING (auth.uid() = id);

-- Create policy to allow users to update their own data
CREATE POLICY IF NOT EXISTS "Users can update own data"
ON users FOR UPDATE
USING (auth.uid() = id);

-- Create policy to allow users to insert their own data
CREATE POLICY IF NOT EXISTS "Users can insert own data"
ON users FOR INSERT
WITH CHECK (auth.uid() = id);

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update updated_at
DROP TRIGGER IF EXISTS update_users_updated_at ON users;
CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
