import { Currency, UserProfile } from './user'
import { Invoice } from './invoice'
import { Reminder } from './reminder'
import { DashboardMetrics, MetricType } from './dashboard'

// Header Component Props
export interface HeaderProps {
  activeTab: 'dashboard' | 'invoices' | 'reminders' | 'analytics'
  userProfile: UserProfile
  onNavigate: (tab: string) => void
  onLogout: () => void
}

// Sidebar Component Props
export interface SidebarProps {
  activeSection: string
  isCollapsed: boolean
  onToggle: () => void
  onQuickAction: (action: QuickAction) => void
}

export type QuickAction = 'add-invoice' | 'sync' | 'clients' | 'templates'

// Footer Component Props
export interface FooterProps {
  contactPhone: string
  contactEmail: string
  linkedinUrl: string
  instagramUrl: string
  onPrivacyClick: () => void
  onTermsClick: () => void
}

// Dashboard Cards Component Props
export interface DashboardCardsProps {
  metrics: DashboardMetrics
  currency: Currency
  onCardClick: (type: MetricType) => void
}

// Invoice Table Component Props
export interface InvoiceTableProps {
  invoices: Invoice[]
  currency: Currency
  isLoading: boolean
  onInvoiceClick: (id: string) => void
}

// Reminder Widget Component Props
export interface ReminderWidgetProps {
  reminders: Reminder[]
  isLoading: boolean
  onReminderClick: (id: string) => void
}

// Currency Selector Component Props
export interface CurrencySelectorProps {
  selectedCurrency: Currency
  onCurrencyChange: (currency: Currency) => void
}
