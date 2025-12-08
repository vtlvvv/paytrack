'use client'

import { useState } from 'react'
import { useOnboardingStore } from '@/lib/onboarding-store'

export default function PaymentGateway() {
  const { data, updateData, setCurrentStep } = useOnboardingStore()
  const [showModal, setShowModal] = useState(false)
  const [apiKey, setApiKey] = useState(data.razorpayApiKey)
  const [secret, setSecret] = useState(data.razorpaySecret)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleConnect = () => {
    const newErrors: Record<string, string> = {}

    if (!apiKey.trim()) {
      newErrors.apiKey = 'API Key is required'
    }

    if (!secret.trim()) {
      newErrors.secret = 'Secret is required'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      updateData({
        razorpayApiKey: apiKey,
        razorpaySecret: secret,
        razorpayConnected: true,
      })
      setShowModal(false)
    }
  }

  const handleSkip = () => {
    setCurrentStep(3)
  }

  const handleNext = () => {
    if (data.razorpayConnected) {
      setCurrentStep(3)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Connect Payment Gateway
        </h2>
        <p className="text-gray-600">Set up Razorpay to accept payments</p>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border border-blue-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center shadow-sm">
              <span className="text-3xl">💳</span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">Razorpay</h3>
              <p className="text-sm text-gray-600">
                Payment gateway for India
              </p>
              {data.razorpayConnected && (
                <p className="text-sm text-green-600 font-medium mt-1">
                  ✓ Connected
                </p>
              )}
            </div>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            {data.razorpayConnected ? 'Reconnect' : 'Connect'}
          </button>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Connect Razorpay
            </h3>
            <p className="text-gray-600 mb-6">
              Enter your Razorpay API credentials
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  API Key <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={apiKey}
                  onChange={(e) => {
                    setApiKey(e.target.value)
                    setErrors({ ...errors, apiKey: '' })
                  }}
                  placeholder="rzp_test_xxxxxxxxxxxxx"
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm ${
                    errors.apiKey ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.apiKey && (
                  <p className="text-red-500 text-sm mt-1">{errors.apiKey}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Secret <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  value={secret}
                  onChange={(e) => {
                    setSecret(e.target.value)
                    setErrors({ ...errors, secret: '' })
                  }}
                  placeholder="••••••••••••••••"
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm ${
                    errors.secret ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.secret && (
                  <p className="text-red-500 text-sm mt-1">{errors.secret}</p>
                )}
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> Find your credentials in Razorpay
                  Dashboard → Settings → API Keys
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConnect}
                  className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Connect
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-between">
        <button
          onClick={() => setCurrentStep(1)}
          className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
        >
          ← Back
        </button>
        <div className="flex gap-3">
          <button
            onClick={handleSkip}
            className="px-8 py-3 text-gray-600 rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            Skip for now
          </button>
          <button
            onClick={handleNext}
            disabled={!data.razorpayConnected}
            className="px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  )
}
