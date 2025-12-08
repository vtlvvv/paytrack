-- Fix updated_at trigger for users table
-- This migration ensures updated_at is properly handled on both INSERT and UPDATE

-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS update_users_updated_at ON users;

-- Recreate the function to handle both INSERT and UPDATE
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for UPDATE operations
CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create trigger for INSERT operations to set updated_at
CREATE OR REPLACE TRIGGER set_users_updated_at_on_insert
  BEFORE INSERT ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Ensure updated_at column has a default value
ALTER TABLE users 
  ALTER COLUMN updated_at SET DEFAULT NOW();

-- Ensure created_at column has a default value
ALTER TABLE users 
  ALTER COLUMN created_at SET DEFAULT NOW();
