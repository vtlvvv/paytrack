-- Add paid_at column to payments table for more precise timestamp tracking
ALTER TABLE payments 
ADD COLUMN IF NOT EXISTS paid_at TIMESTAMP WITH TIME ZONE;

-- Migrate existing data: copy payment_date to paid_at (set time to noon)
UPDATE payments 
SET paid_at = payment_date::timestamp + interval '12 hours'
WHERE paid_at IS NULL;

-- Set default for new rows
ALTER TABLE payments 
ALTER COLUMN paid_at SET DEFAULT NOW();

-- Create index for better query performance on paid_at
CREATE INDEX IF NOT EXISTS idx_payments_paid_at ON payments(paid_at);

-- Add comment for documentation
COMMENT ON COLUMN payments.paid_at IS 'Timestamp when payment was received (replaces payment_date for more precision)';

