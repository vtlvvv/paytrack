'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { UserProfile, Currency } from '@/types'
import { Invoice, ClientResponse } from '@/types/invoice'
import { Reminder } from '@/types/reminder'

export default function InvoiceDetailPage() {
  const router = useRouter()
  const params = useParams()
  const invoiceId = params.id as string

  const [loading, setLoading] = useState(true)
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [invoice, setInvoice] = useState<Invoice | null>(null)
  const [reminders, setReminders] = useState<Reminder[]>([])
  const [responses, setResponses] = useState<ClientResponse[]>([])
  const [currency, setCurrency] = useState<Currency>('INR')

  useEffect(() => {
    fetchInvoiceData()
  }, [invoiceId])

  const fetchInvoiceData = async () => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (!session?.user) {
        router.push('/login')
        return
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

      // Fetch invoice
      const { data: invoiceData, error: invoiceError } = await supabase
        .from('invoices')
        .select('*')
        .eq('id', invoiceId)
        .eq('user_id', session.user.id)
        .single()

      if (invoiceError || !invoiceData) {
        console.error('Invoice not found:', invoiceError)
        router.push('/dashboard')
        return
      }

      // Calculate correct status based on due date
      const today = new Date().toISOString().split('T')[0]
      let correctStatus = invoiceData.status
      
      if (invoiceData.status !== 'Paid' && invoiceData.due_date < today) {
        correctStatus = 'Overdue'
        
        // Update status in database if it's incorrect
        if (invoiceData.status !== 'Overdue') {
          await supabase
            .from('invoices')
            .update({ 
              status: 'Overdue',
              updated_at: new Date().toISOString()
            })
            .eq('id', invoiceId)
        }
      }

      setInvoice({
        id: invoiceData.id,
        userId: invoiceData.user_id,
        clientName: invoiceData.client_name,
        clientEmail: invoiceData.client_email,
        clientPhone: invoiceData.client_phone,
        clientWhatsapp: invoiceData.client_whatsapp,
        invoiceNumber: invoiceData.invoice_number,
        amount: Number(invoiceData.amount),
        dueDate: invoiceData.due_date,
        status: correctStatus,
        items: invoiceData.items || [],
        notes: invoiceData.notes,
        paymentLink: invoiceData.payment_link,
        createdAt: invoiceData.created_at,
        updatedAt: invoiceData.updated_at,
      })

      // Fetch reminders for this invoice
      const { data: remindersData } = await supabase
        .from('reminders')
        .select('*')
        .eq('invoice_id', invoiceId)
        .eq('user_id', session.user.id)
        .order('scheduled_for', { ascending: false })

      if (remindersData) {
        setReminders(
          remindersData.map((rem) => ({
            id: rem.id,
            userId: rem.user_id,
            invoiceId: rem.invoice_id,
            clientName: rem.client_name,
            reminderType: rem.reminder_type,
            channels: rem.channels,
            scheduledFor: rem.scheduled_for,
            sent: rem.sent,
            sentAt: rem.sent_at,
            deliveryStatus: rem.delivery_status,
            opened: rem.opened,
            read: rem.read,
            createdAt: rem.created_at,
          }))
        )
      }

      // Fetch client responses
      const { data: responsesData } = await supabase
        .from('client_responses')
        .select('*')
        .eq('invoice_id', invoiceId)
        .eq('user_id', session.user.id)
        .order('created_at', { ascending: false })

      if (responsesData) {
        setResponses(
          responsesData.map((resp) => ({
            id: resp.id,
            userId: resp.user_id,
            invoiceId: resp.invoice_id,
            channel: resp.channel,
            message: resp.message,
            responseType: resp.response_type,
            createdAt: resp.created_at,
          }))
        )
      }
    } catch (error) {
      console.error('Error fetching invoice data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  const formatCurrency = (value: number): string => {
    const symbols: Record<Currency, string> = {
      INR: '₹',
      USD: '$',
      EUR: '€',
      GBP: '£',
    }

    const formatted = new Intl.NumberFormat('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)

    return `${symbols[currency]}${formatted}`
  }

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  const getStatusDisplay = (status: string) => {
    switch (status) {
      case 'Paid':
        return { emoji: '🟢', text: 'Paid', className: 'bg-green-100 text-green-800' }
      case 'Pending':
        return { emoji: '🟡', text: 'Pending', className: 'bg-yellow-100 text-yellow-800' }
      case 'Overdue':
        return { emoji: '🔴', text: 'Overdue', className: 'bg-red-100 text-red-800' }
      default:
        return { emoji: '⚪', text: status, className: 'bg-gray-100 text-gray-800' }
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    // TODO: Show toast notification
  }

  const handleMarkAsPaid = async () => {
    if (!invoice) return

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (!session?.user) {
        return
      }

      // Update invoice status to Paid
      const { error: invoiceError } = await supabase
        .from('invoices')
        .update({ 
          status: 'Paid',
          updated_at: new Date().toISOString()
        })
        .eq('id', invoice.id)

      if (invoiceError) {
        console.error('Error updating invoice:', invoiceError)
        return
      }

      // Create payment record
      const { error: paymentError } = await supabase
        .from('payments')
        .insert({
          user_id: session.user.id,
          invoice_id: invoice.id,
          amount: invoice.amount,
          paid_at: new Date().toISOString(),
          payment_date: new Date().toISOString().split('T')[0],
        })

      if (paymentError) {
        console.error('Error creating payment record:', paymentError)
        // Continue anyway - invoice is marked as paid
      }

      // Update local state
      setInvoice({ ...invoice, status: 'Paid' })
      
      // Optionally redirect to dashboard to see updated metrics
      // router.push('/dashboard')
    } catch (error) {
      console.error('Error marking invoice as paid:', error)
    }
  }

  if (loading || !userProfile || !invoice) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading invoice...</p>
        </div>
      </div>
    )
  }

  const statusDisplay = getStatusDisplay(invoice.status)

  return (
    <DashboardLayout
      activeTab="invoices"
      userProfile={userProfile}
      onLogout={handleLogout}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => router.back()}
            className="text-sm text-gray-600 hover:text-gray-900 mb-4 flex items-center"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Invoice #{invoice.invoiceNumber}
              </h1>
              <p className="text-gray-600 mt-1">
                Issued: {formatDate(invoice.createdAt)}
              </p>
            </div>
            <span className={`px-4 py-2 rounded-full text-sm font-semibold ${statusDisplay.className}`}>
              {statusDisplay.emoji} {statusDisplay.text}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Client Information */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Client Information</h2>
              <div className="space-y-3">
                <div>
                  <p className="text-2xl font-bold text-gray-900">{invoice.clientName}</p>
                </div>
                {invoice.clientEmail && (
                  <div className="flex items-center text-gray-600">
                    <span className="mr-2">📧</span>
                    <span>{invoice.clientEmail}</span>
                  </div>
                )}
                {invoice.clientPhone && (
                  <div className="flex items-center text-gray-600">
                    <span className="mr-2">📱</span>
                    <span>{invoice.clientPhone}</span>
                  </div>
                )}
                {invoice.clientWhatsapp && (
                  <div className="flex items-center text-gray-600">
                    <span className="mr-2">💬</span>
                    <span>WhatsApp: {invoice.clientWhatsapp}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Invoice Details */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Invoice Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Amount</p>
                  <p className="text-2xl font-bold text-gray-900">{formatCurrency(invoice.amount)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Due Date</p>
                  <p className="text-lg font-semibold text-gray-900">{formatDate(invoice.dueDate)}</p>
                </div>
              </div>

              {invoice.paymentLink && (
                <div className="mt-4">
                  <p className="text-sm text-gray-600 mb-2">Payment Link</p>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={invoice.paymentLink}
                      readOnly
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                    />
                    <button
                      onClick={() => copyToClipboard(invoice.paymentLink!)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm"
                    >
                      Copy
                    </button>
                  </div>
                </div>
              )}

              {invoice.notes && (
                <div className="mt-4">
                  <p className="text-sm text-gray-600 mb-2">Notes</p>
                  <p className="text-gray-900">{invoice.notes}</p>
                </div>
              )}
            </div>

            {/* Reminder History */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Reminder History</h2>
              {reminders.length === 0 ? (
                <p className="text-gray-500 text-sm">No reminders sent yet</p>
              ) : (
                <div className="space-y-3">
                  {reminders.map((reminder) => (
                    <div key={reminder.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium text-gray-900">
                            {formatDate(reminder.scheduledFor)}
                          </span>
                          <span className="text-sm text-gray-600">→</span>
                          <span className="text-sm text-gray-600">
                            {reminder.channels.join(' + ')}
                          </span>
                        </div>
                        {reminder.sent && (
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <span>{reminder.deliveryStatus || 'Delivered'}</span>
                            {reminder.opened && <span>• Opened</span>}
                            {reminder.read && <span>• Read</span>}
                          </div>
                        )}
                        {!reminder.sent && (
                          <span className="text-xs text-yellow-600">Scheduled</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Client Responses */}
            {responses.length > 0 && (
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Client Responses</h2>
                <div className="space-y-3">
                  {responses.map((response) => (
                    <div key={response.id} className="p-3 bg-blue-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-gray-900">{response.channel}</span>
                        <span className="text-xs text-gray-500">
                          {formatDate(response.createdAt)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700">"{response.message}"</p>
                      {response.responseType && (
                        <span className="text-xs text-blue-600 mt-1 inline-block">
                          → {response.responseType}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Payment Tracking */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment Tracking</h2>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  <p className="text-lg font-semibold text-gray-900">{invoice.status}</p>
                </div>
                {invoice.status !== 'Paid' && (
                  <p className="text-sm text-gray-500">No payment received yet</p>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Actions</h2>
              <div className="space-y-3">
                {invoice.status !== 'Paid' && (
                  <button
                    onClick={handleMarkAsPaid}
                    className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm font-medium"
                  >
                    Mark as Paid
                  </button>
                )}
                <button
                  onClick={() => router.push(`/reminders/create?invoiceId=${invoice.id}`)}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium"
                >
                  Send Manual Reminder
                </button>
                <button
                  onClick={() => router.push(`/invoices/${invoice.id}/edit`)}
                  className="w-full px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 text-sm font-medium"
                >
                  Edit
                </button>

              </div>
            </div>
          </div>
        </div>
      </div>


    </DashboardLayout>
  )
}
