'use client'

import { useState } from 'react'
import { useOnboardingStore } from '@/lib/onboarding-store'
import { supabase } from '@/lib/supabase'

export default function BusinessInfo() {
  const { data, updateData, setCurrentStep } = useOnboardingStore()
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)

  const validate = () => {
    const newErrors: Record<string, string> = {}

    if (!data.name.trim()) {
      newErrors.name = 'Your name is required'
    } else if (data.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters'
    }

    if (!data.businessName.trim()) {
      newErrors.businessName = 'Business name is required'
    }

    if (!data.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = 'Invalid email format'
    }

    if (!data.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^\d{10}$/.test(data.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Phone number must be 10 digits'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = async () => {
    if (!validate()) {
      return
    }

    setSaving(true)

    try {
      // Get session
      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (!session) {
        alert('Session expired. Please login again.')
        return
      }

      // Direct Supabase upsert with explicit timestamps
      const now = new Date().toISOString()
      const { error } = await supabase.from('users').upsert(
        {
          id: session.user.id,
          name: data.name,
          email: data.email,
          business_name: data.businessName,
          phone: data.phone,
          updated_at: now,
        },
        {
          onConflict: 'id',
        }
      )

      if (error) {
        throw new Error(error.message || 'Failed to save profile')
      }

      // Move to next step
      setCurrentStep(2)
    } catch (error) {
      console.error('Error saving profile:', error)
      alert(
        error instanceof Error
          ? error.message
          : 'Failed to save profile. Please try again.'
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Business Information
        </h2>
        <p className="text-gray-600">Tell us about your business</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Your Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={data.name}
          onChange={(e) => {
            updateData({ name: e.target.value })
            setErrors({ ...errors, name: '' })
          }}
          placeholder="Enter your full name"
          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.name ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name}</p>
        )}
        <p className="text-gray-500 text-sm mt-1">Minimum 2 characters</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Business Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={data.businessName}
          onChange={(e) => {
            updateData({ businessName: e.target.value })
            setErrors({ ...errors, businessName: '' })
          }}
          placeholder="Enter your business name"
          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.businessName ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.businessName && (
          <p className="text-red-500 text-sm mt-1">{errors.businessName}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Email <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          value={data.email}
          onChange={(e) => {
            updateData({ email: e.target.value })
            setErrors({ ...errors, email: '' })
          }}
          placeholder="business@example.com"
          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.email ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Phone Number <span className="text-red-500">*</span>
        </label>
        <input
          type="tel"
          value={data.phone}
          onChange={(e) => {
            const value = e.target.value.replace(/\D/g, '').slice(0, 10)
            updateData({ phone: value })
            setErrors({ ...errors, phone: '' })
          }}
          placeholder="1234567890"
          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.phone ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.phone && (
          <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
        )}
        <p className="text-gray-500 text-sm mt-1">10 digits only</p>
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleNext}
          disabled={saving}
          className="px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {saving ? (
            <>
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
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
              <span>Saving...</span>
            </>
          ) : (
            'Next →'
          )}
        </button>
      </div>
    </div>
  )
}
