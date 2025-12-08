-- Add missing fields to invoices table
ALTER TABLE invoices
ADD COLUMN IF NOT EXISTS client_email TEXT,
ADD COLUMN IF NOT EXISTS client_phone TEXT,
ADD COLUMN IF NOT EXISTS client_whatsapp TEXT,
ADD COLUMN IF NOT EXISTS items JSONB DEFAULT '[]'::jsonb,
ADD COLUMN IF NOT EXISTS notes TEXT,
ADD COLUMN IF NOT EXISTS payment_link TEXT;

-- Add sent_at field to reminders table
ALTER TABLE reminders
ADD COLUMN IF NOT EXISTS sent_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS delivery_status TEXT,
ADD COLUMN IF NOT EXISTS opened BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS read BOOLEAN DEFAULT FALSE;

-- Create client_responses table for tracking client interactions
CREATE TABLE IF NOT EXISTS client_responses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  invoice_id UUID REFERENCES invoices(id) ON DELETE CASCADE,
  channel TEXT NOT NULL CHECK (channel IN ('WhatsApp', 'Email', 'SMS')),
  message TEXT NOT NULL,
  response_type TEXT CHECK (response_type IN ('PAID', 'QUERY', 'COMPLAINT', 'OTHER')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_client_responses_invoice_id ON client_responses(invoice_id);
CREATE INDEX IF NOT EXISTS idx_client_responses_user_id ON client_responses(user_id);

-- Enable RLS
ALTER TABLE client_responses ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can read own client responses"
ON client_responses FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own client responses"
ON client_responses FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Add comment
COMMENT ON TABLE client_responses IS 'Stores client responses to invoices via various channels';
