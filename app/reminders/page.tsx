'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { UserProfile, Currency } from '@/types'
import Toast, { ToastType } from '@/components/ui/Toast'

interface Reminder {
  id: string
  invoiceNumber: string
  clientName: string
  scheduledDate: string
  channels: string[]
  status: 'Pending' | 'Sent' | 'Failed'
  escalationLevel: 1 | 2 | 3
  invoiceId: string
}

export default function RemindersPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [reminders, setReminders] = useState<Reminder[]>([])
  const [filteredReminders, setFilteredReminders] = useState<Reminder[]>([])
  
  // Filters
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [channelFilter, setChannelFilter] = useState<string>('all')
  const [dateRangeFilter, setDateRangeFilter] = useState<string>('all')
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10
  
  // Toast
  const [toast, setToast] = useState<{
    message: string
    type: ToastType
    isVisible: boolean
  }>({
    message: '',
    type: 'info',
    isVisible: false,
  })

  useEffect(() => {
    fetchData()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [reminders, statusFilter, channelFilter, dateRangeFilter])

  const fetchData = async () => {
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
      }

      // Fetch reminders (mock data for now)
      const mockReminders: Reminder[] = [
        {
          id: '1',
          invoiceNumber: 'INV-2025-001',
          clientName: 'Acme Corp',
          scheduledDate: '2025-12-10T10:00:00',
          channels: ['WhatsApp', 'Email'],
          status: 'Pending',
          escalationLevel: 1,
          invoiceId: 'inv-1',
        },
        {
          id: '2',
          invoiceNumber: 'INV-2025-002',
          clientName: 'Raja Industries',
          scheduledDate: '2025-12-08T14:30:00',
          channels: ['Email'],
          status: 'Sent',
          escalationLevel: 2,
          invoiceId: 'inv-2',
        },
        {
          id: '3',
          invoiceNumber: 'INV-2025-003',
          clientName: 'Tech Solutions',
          scheduledDate: '2025-12-07T09:00:00',
          channels: ['WhatsApp', 'SMS'],
          status: 'Failed',
          escalationLevel: 1,
          invoiceId: 'inv-3',
        },
        {
          id: '4',
          invoiceNumber: 'INV-2025-004',
          clientName: 'Global Enterprises',
          scheduledDate: '2025-12-12T16:00:00',
          channels: ['Email', 'SMS'],
          status: 'Pending',
          escalationLevel: 3,
          invoiceId: 'inv-4',
        },
        {
          id: '5',
          invoiceNumber: 'INV-2025-005',
          clientName: 'Startup Inc',
          scheduledDate: '2025-12-06T11:00:00',
          channels: ['WhatsApp'],
          status: 'Sent',
          escalationLevel: 1,
          invoiceId: 'inv-5',
        },
      ]

      setReminders(mockReminders)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const applyFilters = () => {
    let filtered = [...reminders]

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter((r) => r.status === statusFilter)
    }

    // Channel filter
    if (channelFilter !== 'all') {
      filtered = filtered.filter((r) => r.channels.includes(channelFilter))
    }

    // Date range filter
    if (dateRangeFilter !== 'all') {
      const now = new Date()
      filtered = filtered.filter((r) => {
        const reminderDate = new Date(r.scheduledDate)
        switch (dateRangeFilter) {
          case 'today':
            return reminderDate.toDateString() === now.toDateString()
          case 'week':
            const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)
            return reminderDate >= now && reminderDate <= weekFromNow
          case 'month':
            const monthFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000)
            return reminderDate >= now && reminderDate <= monthFromNow
          default:
            return true
        }
      })
    }

    setFilteredReminders(filtered)
    setCurrentPage(1)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  const showToast = (message: string, type: ToastType) => {
    setToast({ message, type, isVisible: true })
  }

  const hideToast = () => {
    setToast((prev) => ({ ...prev, isVisible: false }))
  }

  const handleResend = (reminder: Reminder) => {
    showToast(`Resending reminder to ${reminder.clientName}...`, 'success')
    // TODO: Implement resend logic
  }

  const handleCancel = (reminder: Reminder) => {
    showToast(`Cancelled reminder for ${reminder.clientName}`, 'info')
    // TODO: Implement cancel logic
  }

  const handleViewInvoice = (invoiceId: string) => {
    router.push(`/invoices/${invoiceId}`)
  }

  const getStatusDisplay = (status: string) => {
    switch (status) {
      case 'Sent':
        return { emoji: '🟢', text: 'Sent', className: 'text-green-600 bg-green-50' }
      case 'Pending':
        return { emoji: '🟡', text: 'Pending', className: 'text-yellow-600 bg-yellow-50' }
      case 'Failed':
        return { emoji: '🔴', text: 'Failed', className: 'text-red-600 bg-red-50' }
      default:
        return { emoji: '⚪', text: status, className: 'text-gray-600 bg-gray-50' }
    }
  }

  const getEscalationTooltip = (level: number) => {
    switch (level) {
      case 1:
        return 'Polite - First reminder'
      case 2:
        return 'Firm - Follow-up reminder'
      case 3:
        return 'Final - Last reminder before action'
      default:
        return 'Unknown'
    }
  }

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  // Calculate metrics
  const upcomingCount = reminders.filter((r) => r.status === 'Pending').length
  const sentCount = reminders.filter((r) => r.status === 'Sent').length
  const failedCount = reminders.filter((r) => r.status === 'Failed').length

  // Pagination
  const totalPages = Math.ceil(filteredReminders.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentReminders = filteredReminders.slice(startIndex, endIndex)

  // Upcoming reminders for widget
  const upcomingReminders = reminders
    .filter((r) => r.status === 'Pending')
    .sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime())
    .slice(0, 5)

  if (loading || !userProfile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading reminders...</p>
        </div>
      </div>
    )
  }

  return (
    <DashboardLayout
      activeTab="reminders"
      userProfile={userProfile}
      onLogout={handleLogout}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Upcoming & Sent Reminders</h1>
          <p className="text-gray-600 mt-1">Manage and track all your payment reminders</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Upcoming</p>
                    <p className="text-3xl font-bold text-yellow-600">{upcomingCount}</p>
                  </div>
                  <div className="text-4xl">🟡</div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Sent</p>
                    <p className="text-3xl font-bold text-green-600">{sentCount}</p>
                  </div>
                  <div className="text-4xl">🟢</div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Failed</p>
                    <p className="text-3xl font-bold text-red-600">{failedCount}</p>
                  </div>
                  <div className="text-4xl">🔴</div>
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="Sent">Sent</option>
                    <option value="Failed">Failed</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Channel
                  </label>
                  <select
                    value={channelFilter}
                    onChange={(e) => setChannelFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Channels</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Email">Email</option>
                    <option value="SMS">SMS</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date Range
                  </label>
                  <select
                    value={dateRangeFilter}
                    onChange={(e) => setDateRangeFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Time</option>
                    <option value="today">Today</option>
                    <option value="week">Next 7 Days</option>
                    <option value="month">Next 30 Days</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Reminders Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Invoice #
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Client Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Scheduled
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Channels
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Level
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {currentReminders.map((reminder) => {
                      const statusDisplay = getStatusDisplay(reminder.status)
                      return (
                        <tr key={reminder.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {reminder.invoiceNumber}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {reminder.clientName}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {formatDateTime(reminder.scheduledDate)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            <div className="flex gap-1">
                              {reminder.channels.map((channel) => (
                                <span
                                  key={channel}
                                  className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
                                >
                                  {channel}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusDisplay.className}`}
                            >
                              <span className="mr-1">{statusDisplay.emoji}</span>
                              {statusDisplay.text}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            <span
                              className="cursor-help"
                              title={getEscalationTooltip(reminder.escalationLevel)}
                            >
                              Level {reminder.escalationLevel}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex gap-2">
                              {reminder.status === 'Failed' && (
                                <button
                                  onClick={() => handleResend(reminder)}
                                  className="text-blue-600 hover:text-blue-900"
                                >
                                  Resend
                                </button>
                              )}
                              {reminder.status === 'Pending' && (
                                <button
                                  onClick={() => handleCancel(reminder)}
                                  className="text-red-600 hover:text-red-900"
                                >
                                  Cancel
                                </button>
                              )}
                              <button
                                onClick={() => handleViewInvoice(reminder.invoiceId)}
                                className="text-gray-600 hover:text-gray-900"
                              >
                                View
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="md:hidden divide-y divide-gray-200">
                {currentReminders.map((reminder) => {
                  const statusDisplay = getStatusDisplay(reminder.status)
                  return (
                    <div key={reminder.id} className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-900">
                          {reminder.invoiceNumber}
                        </span>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusDisplay.className}`}
                        >
                          <span className="mr-1">{statusDisplay.emoji}</span>
                          {statusDisplay.text}
                        </span>
                      </div>
                      <div className="text-sm text-gray-900 mb-1">{reminder.clientName}</div>
                      <div className="text-xs text-gray-500 space-y-1">
                        <div>Scheduled: {formatDateTime(reminder.scheduledDate)}</div>
                        <div className="flex gap-1">
                          {reminder.channels.map((channel) => (
                            <span
                              key={channel}
                              className="px-2 py-1 bg-blue-100 text-blue-800 rounded"
                            >
                              {channel}
                            </span>
                          ))}
                        </div>
                        <div>Level {reminder.escalationLevel}</div>
                      </div>
                      <div className="mt-3 flex gap-2">
                        {reminder.status === 'Failed' && (
                          <button
                            onClick={() => handleResend(reminder)}
                            className="text-xs text-blue-600 hover:text-blue-900"
                          >
                            Resend
                          </button>
                        )}
                        {reminder.status === 'Pending' && (
                          <button
                            onClick={() => handleCancel(reminder)}
                            className="text-xs text-red-600 hover:text-red-900"
                          >
                            Cancel
                          </button>
                        )}
                        <button
                          onClick={() => handleViewInvoice(reminder.invoiceId)}
                          className="text-xs text-gray-600 hover:text-gray-900"
                        >
                          View Invoice
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                  <div className="text-sm text-gray-700">
                    Showing {startIndex + 1} to {Math.min(endIndex, filteredReminders.length)} of{' '}
                    {filteredReminders.length} reminders
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="px-3 py-1 border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                      className="px-3 py-1 border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar - Upcoming Reminders Widget */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Next 5 Reminders</h3>
              {upcomingReminders.length === 0 ? (
                <p className="text-sm text-gray-500">No upcoming reminders</p>
              ) : (
                <div className="space-y-4">
                  {upcomingReminders.map((reminder) => (
                    <div
                      key={reminder.id}
                      className="border-l-4 border-yellow-400 pl-3 py-2 hover:bg-gray-50 cursor-pointer"
                      onClick={() => handleViewInvoice(reminder.invoiceId)}
                    >
                      <div className="text-sm font-medium text-gray-900">
                        {reminder.clientName}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {reminder.invoiceNumber}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {formatDateTime(reminder.scheduledDate)}
                      </div>
                      <div className="flex gap-1 mt-2">
                        {reminder.channels.map((channel) => (
                          <span
                            key={channel}
                            className="px-1.5 py-0.5 bg-blue-100 text-blue-800 text-xs rounded"
                          >
                            {channel}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />
    </DashboardLayout>
  )
}
