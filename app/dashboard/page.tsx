'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import DashboardLayout from '@/components/layout/DashboardLayout'
import CurrencySelector from '@/components/dashboard/CurrencySelector'
import DashboardCards from '@/components/dashboard/DashboardCards'
import CompactInvoiceTable from '@/components/dashboard/CompactInvoiceTable'
import ReminderWidget from '@/components/dashboard/ReminderWidget'
import { UserProfile, Currency, Invoice, Reminder, DashboardMetrics } from '@/types'

export default function Dashboard() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [currency, setCurrency] = useState<Currency>('INR')
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [metrics, setMetrics] = useState<DashboardMetrics>({
    outstanding: 0,
    overdue: 0,
    collected: 0,
    invoicesSentThisMonth: 0,
    averagePaymentTime: 0,
  })
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [reminders, setReminders] = useState<Reminder[]>([])

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (!session?.user) {
        router.push('/login')
        return
      }

      // Update invoice statuses first (check for overdue invoices)
      try {
        await fetch('/api/invoices/update-statuses', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${session.access_token}`,
            'Content-Type': 'application/json',
          },
        })
      } catch (error) {
        console.error('Error updating invoice statuses:', error)
        // Continue even if status update fails
      }

      // Fetch user profile
      const { data: profileData } = await supabase
        .from('users')
        .select('*')
        .eq('id', session.user.id)
        .single()

      if (profileData) {
        const initials = profileData.business_name
          ? profileData.business_name
              .split(' ')
              .map((n: string) => n[0])
              .join('')
              .toUpperCase()
              .slice(0, 2)
          : 'U'

        setUserProfile({
          id: profileData.id,
          name: profileData.name || 'User',
          email: profileData.email,
          businessName: profileData.business_name || 'Business',
          phone: profileData.phone || '',
          gst: profileData.gst,
          logoUrl: profileData.logo_url,
          initials,
          onboardingStatus: profileData.onboarding_status || 'incomplete',
          preferredCurrency: (profileData.preferred_currency as Currency) || 'INR',
          createdAt: profileData.created_at,
          updatedAt: profileData.updated_at,
        })

        setCurrency((profileData.preferred_currency as Currency) || 'INR')
      }

      // Fetch invoices
      const { data: invoicesData } = await supabase
        .from('invoices')
        .select('*')
        .eq('user_id', session.user.id)
        .order('due_date', { ascending: false })
        .limit(10)

      // Fetch reminders
      const { data: remindersData } = await supabase
        .from('reminders')
        .select('*')
        .eq('user_id', session.user.id)
        .eq('sent', false)
        .gte('scheduled_for', new Date().toISOString())
        .order('scheduled_for', { ascending: true })
        .limit(5)

      // Calculate metrics
      const invoicesList = invoicesData || []
      const outstanding = invoicesList
        .filter((inv) => inv.status !== 'Paid')
        .reduce((sum, inv) => sum + Number(inv.amount), 0)

      const today = new Date().toISOString().split('T')[0]
      const overdue = invoicesList
        .filter((inv) => inv.status !== 'Paid' && inv.due_date < today)
        .reduce((sum, inv) => sum + Number(inv.amount), 0)

      // Fetch payments for current month
      // Calculate first day of current month and first day of next month in IST
      const currentDate = new Date()
      
      // Convert to IST (UTC+5:30)
      const istOffset = 5.5 * 60 * 60 * 1000 // 5 hours 30 minutes in milliseconds
      const istDate = new Date(currentDate.getTime() + istOffset)
      
      // Get first day of current month in IST
      const firstDayOfMonth = new Date(
        Date.UTC(istDate.getUTCFullYear(), istDate.getUTCMonth(), 1)
      )
      
      // Get first day of next month in IST
      const firstDayOfNextMonth = new Date(
        Date.UTC(istDate.getUTCFullYear(), istDate.getUTCMonth() + 1, 1)
      )

      // Query payments where paid_at is within current month
      // Use paid_at for precise timestamp, fallback to payment_date if needed
      const { data: paymentsData } = await supabase
        .from('payments')
        .select('amount, paid_at, payment_date')
        .eq('user_id', session.user.id)
        .gte('paid_at', firstDayOfMonth.toISOString())
        .lt('paid_at', firstDayOfNextMonth.toISOString())

      // Calculate collected amount for current month
      const collected = (paymentsData || []).reduce(
        (sum, payment) => sum + Number(payment.amount),
        0
      )

      setMetrics({ outstanding, overdue, collected, invoicesSentThisMonth: 0, averagePaymentTime: 0 })
      
      // Map invoices to correct format with status calculation
      // (reuse 'today' variable already defined above)
      const mappedInvoices: Invoice[] = invoicesList.map((inv) => {
        // Calculate correct status based on due date
        let correctStatus = inv.status
        if (inv.status !== 'Paid' && inv.due_date < today) {
          correctStatus = 'Overdue'
        }
        
        return {
          id: inv.id,
          userId: inv.user_id,
          clientName: inv.client_name,
          clientEmail: inv.client_email,
          invoiceNumber: inv.invoice_number,
          amount: Number(inv.amount),
          dueDate: inv.due_date,
          status: correctStatus,
          items: inv.items || [],
          notes: inv.notes,
          createdAt: inv.created_at,
          updatedAt: inv.updated_at,
        }
      })

      // Map reminders to correct format
      const mappedReminders: Reminder[] = (remindersData || []).map((rem) => ({
        id: rem.id,
        userId: rem.user_id,
        invoiceId: rem.invoice_id,
        clientName: rem.client_name,
        reminderType: rem.reminder_type,
        channels: rem.channels,
        scheduledFor: rem.scheduled_for,
        sent: rem.sent,
        sentAt: rem.sent_at,
        createdAt: rem.created_at,
      }))

      setInvoices(mappedInvoices)
      setReminders(mappedReminders)
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  const handleCurrencyChange = (newCurrency: Currency) => {
    setCurrency(newCurrency)
    // TODO: Save to user preferences
  }

  const handleCardClick = (type: string) => {
    router.push(`/invoices?filter=${type}`)
  }

  const handleInvoiceClick = (id: string) => {
    if (id === 'create') {
      router.push('/invoices/create')
    } else {
      router.push(`/invoices/${id}`)
    }
  }

  const handleReminderClick = (id: string) => {
    router.push(`/reminders/${id}`)
  }

  if (loading || !userProfile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <DashboardLayout
      activeTab="dashboard"
      userProfile={userProfile}
      onLogout={handleLogout}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header with Currency Selector */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">
              Track your payments and invoices
            </p>
          </div>
          <CurrencySelector
            selectedCurrency={currency}
            onCurrencyChange={handleCurrencyChange}
          />
        </div>

        {/* Summary Cards */}
        <div className="mb-8">
          <DashboardCards
            metrics={metrics}
            currency={currency}
            onCardClick={handleCardClick}
          />
        </div>

        {/* Invoices and Reminders */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <CompactInvoiceTable
              invoices={invoices}
              currency={currency}
              isLoading={false}
              onInvoiceClick={handleInvoiceClick}
            />
          </div>
          <div>
            <ReminderWidget
              reminders={reminders}
              isLoading={false}
              onReminderClick={handleReminderClick}
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
