export interface UserProfile {
  id: string
  name: string
  email: string
  businessName: string
  phone: string
  gst?: string
  logoUrl?: string
  initials: string
  onboardingStatus: 'incomplete' | 'complete'
  preferredCurrency: Currency
  createdAt: string
  updatedAt: string
}

export type Currency = 'INR' | 'USD' | 'EUR' | 'GBP'
