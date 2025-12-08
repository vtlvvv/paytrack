'use client'

import { useState, ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import Header from './Header'
import Footer from './Footer'
import Sidebar from './Sidebar'
import { UserProfile, QuickAction } from '@/types'

interface DashboardLayoutProps {
  children: ReactNode
  activeTab?: 'dashboard' | 'invoices' | 'reminders' | 'analytics'
  activeSection?: string
  userProfile: UserProfile
  onLogout: () => void
}

export default function DashboardLayout({
  children,
  activeTab = 'dashboard',
  activeSection = '',
  userProfile,
  onLogout,
}: DashboardLayoutProps) {
  const router = useRouter()
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)

  const handleNavigate = (tab: string) => {
    router.push(`/${tab}`)
  }

  const handleQuickAction = (action: QuickAction) => {
    switch (action) {
      case 'add-invoice':
        router.push('/invoices/create')
        break
      case 'sync':
        // Trigger sync action
        console.log('Sync triggered')
        break
      case 'clients':
        router.push('/clients')
        break
      case 'templates':
        router.push('/templates')
        break
    }
  }

  const handlePrivacyClick = () => {
    router.push('/privacy')
  }

  const handleTermsClick = () => {
    router.push('/terms')
  }

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header - Fixed at top */}
      <Header
        activeTab={activeTab}
        userProfile={userProfile}
        onNavigate={handleNavigate}
        onLogout={onLogout}
      />

      {/* Main Content Area with Sidebar */}
      <div className="flex flex-1 pt-16 pb-16">
        {/* Sidebar - Below header, above footer */}
        <Sidebar
          activeSection={activeSection}
          isCollapsed={isSidebarCollapsed}
          onToggle={toggleSidebar}
          onQuickAction={handleQuickAction}
        />

        {/* Main Content - Scrollable */}
        <main
          className={`flex-1 overflow-y-auto transition-all duration-300 ${
            isSidebarCollapsed ? 'md:ml-20' : 'md:ml-64'
          }`}
        >
          <div className="w-full h-full">{children}</div>
        </main>
      </div>

      {/* Footer - Fixed at bottom */}
      <Footer
        contactPhone="+91-1234567890"
        contactEmail="support@paytrack.com"
        linkedinUrl="https://linkedin.com/company/paytrack"
        instagramUrl="https://instagram.com/paytrack"
        onPrivacyClick={handlePrivacyClick}
        onTermsClick={handleTermsClick}
      />
    </div>
  )
}
