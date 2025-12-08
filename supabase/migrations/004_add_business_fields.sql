-- Add business-related fields to users table
-- This migration adds support for storing business information

-- Add business_name column
DO $ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'users' AND column_name = 'business_name'
  ) THEN
    ALTER TABLE users ADD COLUMN business_name TEXT;
  END IF;
END $;

-- Add phone column
DO $ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'users' AND column_name = 'phone'
  ) THEN
    ALTER TABLE users ADD COLUMN phone TEXT;
  END IF;
END $;

-- Add gst_number column
DO $ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'users' AND column_name = 'gst_number'
  ) THEN
    ALTER TABLE users ADD COLUMN gst_number TEXT;
  END IF;
END $;

-- Create index for faster queries on business_name
CREATE INDEX IF NOT EXISTS idx_users_business_name 
ON users(business_name);

-- Add comment to document the table structure
COMMENT ON COLUMN users.business_name IS 'Name of the user business';
COMMENT ON COLUMN users.phone IS 'Contact phone number';
COMMENT ON COLUMN users.gst_number IS 'GST registration number (optional)';
