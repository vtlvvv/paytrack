'use client'

import { useEffect } from 'react'
import { useOnboardingStore } from '@/lib/onboarding-store'
import { supabase } from '@/lib/supabase'
import BusinessInfo from '@/components/wizard/BusinessInfo'
import PaymentGateway from '@/components/wizard/PaymentGateway'
import ReminderPreferences from '@/components/wizard/ReminderPreferences'

export default function OnboardingPage() {
  const { currentStep, data, updateData } = useOnboardingStore()

  useEffect(() => {
    // Prefill email from session
    const loadUserEmail = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession()
      if (session?.user?.email && !data.email) {
        updateData({ email: session.user.email })
      }
    }
    loadUserEmail()
  }, [data.email, updateData])

  const steps = [
    { number: 1, title: 'Business Info' },
    { number: 2, title: 'Payment Gateway' },
    { number: 3, title: 'Reminders' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-3xl">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                    step.number <= currentStep
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {step.number}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`flex-1 h-1 mx-2 transition-all ${
                      step.number < currentStep
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600'
                        : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm">
            {steps.map((step) => (
              <span
                key={step.number}
                className={`${
                  step.number === currentStep
                    ? 'font-semibold text-blue-600'
                    : 'text-gray-500'
                }`}
              >
                {step.title}
              </span>
            ))}
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {currentStep === 1 && <BusinessInfo />}
          {currentStep === 2 && <PaymentGateway />}
          {currentStep === 3 && <ReminderPreferences />}
        </div>

        {/* Help Text */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Step {currentStep} of {steps.length}
          </p>
        </div>
      </div>
    </div>
  )
}
