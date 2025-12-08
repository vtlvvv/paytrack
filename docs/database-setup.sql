-- =====================================================
-- COLLECTLY DATABASE SETUP - COMPLETE SCHEMA
-- =====================================================
-- This script creates all tables, RLS policies, triggers, and indexes
-- for the Collectly invoice management and payment tracking platform
-- =====================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- 1. USERS TABLE
-- =====================================================
-- Extends auth.users with business profile information

CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  business_name TEXT,
  phone TEXT,
  onboarding_status TEXT DEFAULT 'pending' CHECK (onboarding_status IN ('pending', 'complete')),
  razorpay_connected BOOLEAN DEFAULT FALSE,
  razorpay_api_key TEXT,
  razorpay_secret TEXT,
  reminder_enabled BOOLEAN DEFAULT FALSE,
  reminder_time TEXT DEFAULT '10:00',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can view own profile"
  ON public.users FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.users FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON public.users FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Index for faster lookups
CREATE INDEX IF NOT EXISTS idx_users_email ON public.users(email);
CREATE INDEX IF NOT EXISTS idx_users_onboarding_status ON public.users(onboarding_status);

-- =====================================================
-- 2. INVOICES TABLE
-- =====================================================
-- Stores all invoices created by users

CREATE TABLE IF NOT EXISTS public.invoices (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  client_name TEXT NOT NULL,
  client_email TEXT,
  invoice_number TEXT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL CHECK (amount > 0),
  due_date DATE NOT NULL,
  status TEXT DEFAULT 'Pending' CHECK (status IN ('Pending', 'Paid', 'Overdue', 'Cancelled')),
  items JSONB DEFAULT '[]',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, invoice_number)
);

-- Enable RLS
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;

-- RLS Policies for invoices table
CREATE POLICY "Users can view own invoices"
  ON public.invoices FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own invoices"
  ON public.invoices FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own invoices"
  ON public.invoices FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own invoices"
  ON public.invoices FOR DELETE
  USING (auth.uid() = user_id);

-- Indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_invoices_user_id ON public.invoices(user_id);
CREATE INDEX IF NOT EXISTS idx_invoices_status ON public.invoices(status);
CREATE INDEX IF NOT EXISTS idx_invoices_due_date ON public.invoices(due_date);
CREATE INDEX IF NOT EXISTS idx_invoices_created_at ON public.invoices(created_at DESC);

-- =====================================================
-- 3. PAYMENTS TABLE
-- =====================================================
-- Tracks all payments received

CREATE TABLE IF NOT EXISTS public.payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  invoice_id UUID REFERENCES public.invoices(id) ON DELETE SET NULL,
  amount DECIMAL(10, 2) NOT NULL CHECK (amount > 0),
  payment_date DATE NOT NULL DEFAULT CURRENT_DATE,
  payment_method TEXT,
  transaction_id TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

-- RLS Policies for payments table
CREATE POLICY "Users can view own payments"
  ON public.payments FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own payments"
  ON public.payments FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own payments"
  ON public.payments FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own payments"
  ON public.payments FOR DELETE
  USING (auth.uid() = user_id);

-- Indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_payments_user_id ON public.payments(user_id);
CREATE INDEX IF NOT EXISTS idx_payments_invoice_id ON public.payments(invoice_id);
CREATE INDEX IF NOT EXISTS idx_payments_payment_date ON public.payments(payment_date DESC);

-- =====================================================
-- 4. REMINDERS TABLE
-- =====================================================
-- Stores scheduled and sent reminders

CREATE TABLE IF NOT EXISTS public.reminders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  invoice_id UUID REFERENCES public.invoices(id) ON DELETE CASCADE,
  client_name TEXT NOT NULL,
  reminder_type TEXT NOT NULL,
  channels TEXT[] DEFAULT ARRAY['email'],
  scheduled_for TIMESTAMPTZ NOT NULL,
  sent BOOLEAN DEFAULT FALSE,
  sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.reminders ENABLE ROW LEVEL SECURITY;

-- RLS Policies for reminders table
CREATE POLICY "Users can view own reminders"
  ON public.reminders FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own reminders"
  ON public.reminders FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own reminders"
  ON public.reminders FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own reminders"
  ON public.reminders FOR DELETE
  USING (auth.uid() = user_id);

-- Indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_reminders_user_id ON public.reminders(user_id);
CREATE INDEX IF NOT EXISTS idx_reminders_invoice_id ON public.reminders(invoice_id);
CREATE INDEX IF NOT EXISTS idx_reminders_scheduled_for ON public.reminders(scheduled_for);
CREATE INDEX IF NOT EXISTS idx_reminders_sent ON public.reminders(sent);

-- =====================================================
-- 5. ACTIVITY_LOGS TABLE (NEW - for Enhanced Dashboard)
-- =====================================================
-- Tracks all user actions for the activity feed

CREATE TABLE IF NOT EXISTS public.activity_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  activity_type TEXT NOT NULL CHECK (activity_type IN ('invoice_created', 'invoice_sent', 'reminder_sent', 'payment_received', 'invoice_updated', 'invoice_deleted')),
  description TEXT NOT NULL,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

-- RLS Policies for activity_logs table
CREATE POLICY "Users can view own activity logs"
  ON public.activity_logs FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own activity logs"
  ON public.activity_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_activity_logs_user_id ON public.activity_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_activity_logs_created_at ON public.activity_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_activity_logs_activity_type ON public.activity_logs(activity_type);

-- =====================================================
-- 6. REMINDER_SETTINGS TABLE (NEW - for Enhanced Dashboard)
-- =====================================================
-- Stores user's reminder automation preferences

CREATE TABLE IF NOT EXISTS public.reminder_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  auto_send_enabled BOOLEAN DEFAULT FALSE,
  frequency_days INTEGER DEFAULT 7 CHECK (frequency_days >= 1 AND frequency_days <= 365),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.reminder_settings ENABLE ROW LEVEL SECURITY;

-- RLS Policies for reminder_settings table
CREATE POLICY "Users can view own reminder settings"
  ON public.reminder_settings FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own reminder settings"
  ON public.reminder_settings FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own reminder settings"
  ON public.reminder_settings FOR UPDATE
  USING (auth.uid() = user_id);

-- Index for faster lookups
CREATE INDEX IF NOT EXISTS idx_reminder_settings_user_id ON public.reminder_settings(user_id);

-- =====================================================
-- 7. TRIGGERS FOR UPDATED_AT
-- =====================================================
-- Automatically update updated_at timestamp on row changes

-- Create function to update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to all tables with updated_at
CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON public.users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_invoices_updated_at
  BEFORE UPDATE ON public.invoices
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_payments_updated_at
  BEFORE UPDATE ON public.payments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_reminders_updated_at
  BEFORE UPDATE ON public.reminders
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_reminder_settings_updated_at
  BEFORE UPDATE ON public.reminder_settings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- 8. FUNCTION TO AUTO-UPDATE INVOICE STATUS
-- =====================================================
-- Automatically mark invoices as overdue when past due date

CREATE OR REPLACE FUNCTION update_overdue_invoices()
RETURNS void AS $$
BEGIN
  UPDATE public.invoices
  SET status = 'Overdue'
  WHERE status = 'Pending'
    AND due_date < CURRENT_DATE;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =====================================================
-- 9. HELPER VIEWS (OPTIONAL)
-- =====================================================
-- Useful views for dashboard queries

-- View for invoice statistics
CREATE OR REPLACE VIEW invoice_stats AS
SELECT 
  user_id,
  COUNT(*) as total_invoices,
  COUNT(*) FILTER (WHERE status = 'Pending') as pending_count,
  COUNT(*) FILTER (WHERE status = 'Paid') as paid_count,
  COUNT(*) FILTER (WHERE status = 'Overdue') as overdue_count,
  SUM(amount) FILTER (WHERE status = 'Pending') as total_pending,
  SUM(amount) FILTER (WHERE status = 'Overdue') as total_overdue,
  SUM(amount) FILTER (WHERE status = 'Paid') as total_paid
FROM public.invoices
GROUP BY user_id;

-- =====================================================
-- 10. SAMPLE DATA (OPTIONAL - for testing)
-- =====================================================
-- Uncomment to insert sample data for testing

/*
-- Insert sample user (replace with actual auth.users id)
INSERT INTO public.users (id, email, business_name, phone, onboarding_status)
VALUES 
  ('00000000-0000-0000-0000-000000000000', 'test@example.com', 'Test Business', '1234567890', 'complete')
ON CONFLICT (id) DO NOTHING;

-- Insert sample invoices
INSERT INTO public.invoices (user_id, client_name, client_email, invoice_number, amount, due_date, status)
VALUES 
  ('00000000-0000-0000-0000-000000000000', 'Acme Corp', 'acme@example.com', 'INV-001', 5000.00, CURRENT_DATE + INTERVAL '7 days', 'Pending'),
  ('00000000-0000-0000-0000-000000000000', 'Tech Solutions', 'tech@example.com', 'INV-002', 3500.00, CURRENT_DATE - INTERVAL '5 days', 'Overdue'),
  ('00000000-0000-0000-0000-000000000000', 'Global Industries', 'global@example.com', 'INV-003', 7500.00, CURRENT_DATE - INTERVAL '30 days', 'Paid')
ON CONFLICT (user_id, invoice_number) DO NOTHING;

-- Insert sample payment
INSERT INTO public.payments (user_id, invoice_id, amount, payment_date, payment_method)
SELECT 
  '00000000-0000-0000-0000-000000000000',
  id,
  7500.00,
  CURRENT_DATE - INTERVAL '25 days',
  'Bank Transfer'
FROM public.invoices
WHERE invoice_number = 'INV-003'
LIMIT 1;

-- Insert sample activity logs
INSERT INTO public.activity_logs (user_id, activity_type, description, metadata)
VALUES 
  ('00000000-0000-0000-0000-000000000000', 'invoice_created', 'Created invoice INV-001 for Acme Corp', '{"invoice_number": "INV-001", "amount": 5000}'),
  ('00000000-0000-0000-0000-000000000000', 'payment_received', 'Received payment of ₹7,500 for INV-003', '{"invoice_number": "INV-003", "amount": 7500}');
*/

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Run these to verify the setup

-- Check all tables exist
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
  AND table_name IN ('users', 'invoices', 'payments', 'reminders', 'activity_logs', 'reminder_settings')
ORDER BY table_name;

-- Check RLS is enabled
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
  AND tablename IN ('users', 'invoices', 'payments', 'reminders', 'activity_logs', 'reminder_settings');

-- Check policies exist
SELECT tablename, policyname 
FROM pg_policies 
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- Check triggers exist
SELECT trigger_name, event_object_table 
FROM information_schema.triggers 
WHERE trigger_schema = 'public'
ORDER BY event_object_table, trigger_name;

-- =====================================================
-- SETUP COMPLETE!
-- =====================================================
-- All tables, RLS policies, triggers, and indexes are now created
-- Your Collectly database is ready for use!
-- =====================================================
