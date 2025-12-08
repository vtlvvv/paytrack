import { create } from 'zustand'

interface OnboardingData {
  // Step 1: Business Info
  name: string
  businessName: string
  email: string
  phone: string

  // Step 2: Payment Gateway
  razorpayConnected: boolean
  razorpayApiKey: string
  razorpaySecret: string

  // Step 3: Reminder Preferences
  reminderTime: string
  reminderEnabled: boolean
}

interface OnboardingStore {
  currentStep: number
  data: OnboardingData
  setCurrentStep: (step: number) => void
  updateData: (data: Partial<OnboardingData>) => void
  resetData: () => void
}

const initialData: OnboardingData = {
  name: '',
  businessName: '',
  email: '',
  phone: '',
  razorpayConnected: false,
  razorpayApiKey: '',
  razorpaySecret: '',
  reminderTime: '10:00',
  reminderEnabled: true,
}

export const useOnboardingStore = create<OnboardingStore>((set) => ({
  currentStep: 1,
  data: initialData,
  setCurrentStep: (step) => set({ currentStep: step }),
  updateData: (newData) =>
    set((state) => ({
      data: { ...state.data, ...newData },
    })),
  resetData: () => set({ data: initialData, currentStep: 1 }),
}))
