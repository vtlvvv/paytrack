'use client'

interface ProfileSectionProps {
  businessName: string
  email: string
  phone: string
  loading: boolean
}

export default function ProfileSection({
  businessName,
  email,
  phone,
  loading,
}: ProfileSectionProps) {
  return (
    <div className="p-6 border-b border-gray-200">
      <div className="flex items-center gap-3 mb-4">
        <svg
          className="w-6 h-6 text-blue-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
        <h2 className="text-lg font-semibold text-gray-900">Profile</h2>
      </div>

      {loading ? (
        <div className="space-y-3">
          <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
        </div>
      ) : (
        <div className="space-y-3">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wide">
              Business Name
            </p>
            <p className="text-sm font-medium text-gray-900 mt-1">
              {businessName || 'Not set'}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wide">
              Email
            </p>
            <p className="text-sm font-medium text-gray-900 mt-1 break-all">
              {email || 'Not set'}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wide">
              Phone
            </p>
            <p className="text-sm font-medium text-gray-900 mt-1">
              {phone || 'Not set'}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
