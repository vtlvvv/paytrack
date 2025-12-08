'use client'

import { useState } from 'react'
import { useOnboardingStore } from '@/lib/onboarding-store'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function ReminderPreferences() {
  const router = useRouter()
  const { data, updateData, setCurrentStep } = useOnboardingStore()
  const [isLoading, setIsLoading] = useState(false)

  const handleFinish = async () => {
    setIsLoading(true)

    try {
      // Get current user session
      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (session?.user) {
        // Save onboarding data to database with explicit timestamp
        const now = new Date().toISOString()
        const { error } = await supabase.from('users').upsert(
          {
            id: session.user.id,
            email: session.user.email,
            onboarding_status: 'complete',
            business_name: data.businessName,
            phone: data.phone,
            razorpay_connected: data.razorpayConnected,
            reminder_time: data.reminderTime,
            reminder_enabled: data.reminderEnabled,
            updated_at: now,
          },
          {
            onConflict: 'id',
          }
        )

        if (error) {
          console.error('Error saving onboarding data:', error)
        }
      }

      // Redirect to dashboard or success page
      router.push('/dashboard')
    } catch (error) {
      console.error('Error completing onboarding:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Reminder Preferences
        </h2>
        <p className="text-gray-600">
          Configure automatic payment reminders
        </p>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border border-blue-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-gray-900">Email Reminders</h3>
            <p className="text-sm text-gray-600">
              Send reminders 1 week before due date
            </p>
          </div>
          <button
            onClick={() => updateData({ reminderEnabled: !data.reminderEnabled })}
            className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
              data.reminderEnabled
                ? 'bg-blue-600'
                : 'bg-gray-300'
            }`}
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                data.reminderEnabled ? 'translate-x-7' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {data.reminderEnabled && (
          <div className="mt-4 pt-4 border-t border-blue-200">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reminder Time (IST)
            </label>
            <input
              type="time"
              value={data.reminderTime}
              onChange={(e) => updateData({ reminderTime: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-sm text-gray-500 mt-2">
              Reminders will be sent at this time every day
            </p>
          </div>
        )}
      </div>

      {/* Preview Section */}
      {data.reminderEnabled && (
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <h4 className="font-semibold text-gray-900 mb-3">
            Preview: Sample Reminder
          </h4>
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-5 h-5 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900 mb-1">
                  Payment Reminder
                </p>
                <p className="text-sm text-gray-700">
                  Your invoice <span className="font-semibold">#INV-001</span>{' '}
                  for <span className="font-semibold">₹10,000</span> is due in{' '}
                  <span className="font-semibold">7 days</span>.
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Sent at {data.reminderTime} IST
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-between">
        <button
          onClick={() => setCurrentStep(2)}
          className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
          disabled={isLoading}
        >
          ← Back
        </button>
        <button
          onClick={handleFinish}
          disabled={isLoading}
          className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <svg
                className="animate-spin h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Finishing...
            </span>
          ) : (
            'Finish Setup'
          )}
        </button>
      </div>
    </div>
  )
}
