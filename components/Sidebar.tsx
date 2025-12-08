'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import ProfileSection from './ProfileSection'
import SettingsSection from './SettingsSection'

interface UserProfile {
  businessName: string
  email: string
  phone: string
}

export default function Sidebar() {
  const [userData, setUserData] = useState<UserProfile>({
    businessName: '',
    email: '',
    phone: '',
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUserProfile()
  }, [])

  const fetchUserProfile = async () => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (!session?.user) {
        setLoading(false)
        return
      }

      // Fetch user profile from users table
      const { data: profileData, error } = await supabase
        .from('users')
        .select('business_name, email, phone')
        .eq('id', session.user.id)
        .single()

      if (error) {
        console.error('Error fetching profile:', error)
        // Fallback to session data
        setUserData({
          businessName: session.user.user_metadata?.business_name || '',
          email: session.user.email || '',
          phone: session.user.user_metadata?.phone || '',
        })
      } else {
        setUserData({
          businessName: profileData?.business_name || '',
          email: profileData?.email || session.user.email || '',
          phone: profileData?.phone || '',
        })
      }
    } catch (error) {
      console.error('Error in fetchUserProfile:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <aside className="w-64 bg-white shadow-lg h-screen fixed left-0 top-0 flex flex-col">
      {/* Logo/Brand */}
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-green-500 bg-clip-text text-transparent">
          PayTrack
        </h1>
      </div>
      
      <ProfileSection
        businessName={userData.businessName}
        email={userData.email}
        phone={userData.phone}
        loading={loading}
      />
      <SettingsSection />
    </aside>
  )
}
