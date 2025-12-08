-- Add currency column to invoices table
ALTER TABLE invoices
ADD COLUMN IF NOT EXISTS currency TEXT DEFAULT 'INR' CHECK (currency IN ('INR', 'USD', 'EUR', 'GBP'));

-- Add comment
COMMENT ON COLUMN invoices.currency IS 'Currency used for this invoice (INR, USD, EUR, GBP)';
