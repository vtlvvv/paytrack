'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { UserProfile, Currency } from '@/types'
import { Invoice } from '@/types/invoice'

export default function InvoicesPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [currency, setCurrency] = useState<Currency>('INR')
  const [filter, setFilter] = useState<'all' | 'Paid' | 'Pending' | 'Overdue'>('all')

  useEffect(() => {
    fetchInvoices()
  }, [filter])

  const fetchInvoices = async () => {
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

      // Fetch invoices
      let query = supabase
        .from('invoices')
        .select('*')
        .eq('user_id', session.user.id)
        .order('due_date', { ascending: false })

      if (filter !== 'all') {
        query = query.eq('status', filter)
      }

      const { data: invoicesData } = await query

      if (invoicesData) {
        const mappedInvoices: Invoice[] = invoicesData.map((inv) => ({
          id: inv.id,
          userId: inv.user_id,
          clientName: inv.client_name,
          clientEmail: inv.client_email,
          clientPhone: inv.client_phone,
          clientWhatsapp: inv.client_whatsapp,
          invoiceNumber: inv.invoice_number,
          amount: Number(inv.amount),
          dueDate: inv.due_date,
          status: inv.status,
          items: inv.items || [],
          notes: inv.notes,
          paymentLink: inv.payment_link,
          createdAt: inv.created_at,
          updatedAt: inv.updated_at,
        }))

        setInvoices(mappedInvoices)
      }
    } catch (error) {
      console.error('Error fetching invoices:', error)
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
        return { emoji: '🟢', text: 'Paid', className: 'text-green-600' }
      case 'Pending':
        return { emoji: '🟡', text: 'Pending', className: 'text-yellow-600' }
      case 'Overdue':
        return { emoji: '🔴', text: 'Overdue', className: 'text-red-600' }
      default:
        return { emoji: '⚪', text: status, className: 'text-gray-600' }
    }
  }

  if (loading || !userProfile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading invoices...</p>
        </div>
      </div>
    )
  }

  return (
    <DashboardLayout
      activeTab="invoices"
      userProfile={userProfile}
      onLogout={handleLogout}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Invoices</h1>
            <p className="text-gray-600 mt-1">Manage all your invoices</p>
          </div>
          <button
            onClick={() => router.push('/invoices/create')}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium"
          >
            + Create Invoice
          </button>
        </div>

        {/* Filters */}
        <div className="mb-6 flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-md text-sm font-medium ${
              filter === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('Pending')}
            className={`px-4 py-2 rounded-md text-sm font-medium ${
              filter === 'Pending'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Pending
          </button>
          <button
            onClick={() => setFilter('Paid')}
            className={`px-4 py-2 rounded-md text-sm font-medium ${
              filter === 'Paid'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Paid
          </button>
          <button
            onClick={() => setFilter('Overdue')}
            className={`px-4 py-2 rounded-md text-sm font-medium ${
              filter === 'Overdue'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Overdue
          </button>
        </div>

        {/* Invoices Table */}
        <div className="bg-white rounded-lg shadow">
          {invoices.length === 0 ? (
            <div className="p-12 text-center">
              <svg
                className="mx-auto h-12 w-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No invoices</h3>
              <p className="mt-1 text-sm text-gray-500">
                Get started by creating a new invoice.
              </p>
              <div className="mt-6">
                <button
                  onClick={() => router.push('/invoices/create')}
                  className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                >
                  <svg
                    className="-ml-1 mr-2 h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  Create Invoice
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Client Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Invoice Number
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Amount
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Due Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {invoices.map((invoice) => {
                      const statusDisplay = getStatusDisplay(invoice.status)
                      return (
                        <tr
                          key={invoice.id}
                          className="hover:bg-gray-50 cursor-pointer"
                          onClick={() => router.push(`/invoices/${invoice.id}`)}
                        >
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {invoice.clientName}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {invoice.invoiceNumber}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                            {formatCurrency(invoice.amount)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {formatDate(invoice.dueDate)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center text-sm font-medium ${statusDisplay.className}`}
                            >
                              <span className="mr-1">{statusDisplay.emoji}</span>
                              {statusDisplay.text}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                router.push(`/invoices/${invoice.id}`)
                              }}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="md:hidden divide-y divide-gray-200">
                {invoices.map((invoice) => {
                  const statusDisplay = getStatusDisplay(invoice.status)
                  return (
                    <div
                      key={invoice.id}
                      onClick={() => router.push(`/invoices/${invoice.id}`)}
                      className="p-4 hover:bg-gray-50 cursor-pointer"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-900">
                          {invoice.clientName}
                        </span>
                        <span
                          className={`inline-flex items-center text-sm font-medium ${statusDisplay.className}`}
                        >
                          <span className="mr-1">{statusDisplay.emoji}</span>
                          {statusDisplay.text}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500 space-y-1">
                        <div className="flex justify-between">
                          <span>Invoice:</span>
                          <span className="font-medium">{invoice.invoiceNumber}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Amount:</span>
                          <span className="font-medium text-gray-900">
                            {formatCurrency(invoice.amount)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Due:</span>
                          <span className="font-medium">{formatDate(invoice.dueDate)}</span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
