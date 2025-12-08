'use client'

import { useState, useEffect, useRef } from 'react'
import { supabase } from '@/lib/supabase'

interface Client {
  id: string
  name: string
  email?: string
  phone?: string
  whatsapp?: string
}

interface ClientAutocompleteProps {
  value: string
  onSelect: (client: Client | null) => void
  onCreateNew: () => void
  className?: string
}

export default function ClientAutocomplete({
  value,
  onSelect,
  onCreateNew,
  className = '',
}: ClientAutocompleteProps) {
  const [searchTerm, setSearchTerm] = useState(value)
  const [clients, setClients] = useState<Client[]>([])
  const [filteredClients, setFilteredClients] = useState<Client[]>([])
  const [showDropdown, setShowDropdown] = useState(false)
  const [loading, setLoading] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    fetchClients()
  }, [])

  useEffect(() => {
    setSearchTerm(value)
  }, [value])

  useEffect(() => {
    // Close dropdown when clicking outside
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const fetchClients = async () => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (!session?.user) return

      const { data, error } = await supabase
        .from('clients')
        .select('*')
        .eq('user_id', session.user.id)
        .order('name', { ascending: true })

      if (!error && data) {
        setClients(data)
      }
    } catch (error) {
      console.error('Error fetching clients:', error)
    }
  }

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    setShowDropdown(true)

    if (term.trim() === '') {
      setFilteredClients(clients)
      return
    }

    // Fuzzy search on name, email, phone
    const lowerTerm = term.toLowerCase()
    const filtered = clients.filter(
      (client) =>
        client.name.toLowerCase().includes(lowerTerm) ||
        client.email?.toLowerCase().includes(lowerTerm) ||
        client.phone?.includes(term) ||
        client.whatsapp?.includes(term)
    )

    setFilteredClients(filtered)
  }

  const handleSelectClient = (client: Client) => {
    setSearchTerm(client.name)
    setShowDropdown(false)
    onSelect(client)
  }

  const handleCreateNew = () => {
    setShowDropdown(false)
    onCreateNew()
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => handleSearch(e.target.value)}
        onFocus={() => {
          setShowDropdown(true)
          if (searchTerm === '') {
            setFilteredClients(clients)
          }
        }}
        className={className}
        placeholder="Search or add new client..."
        autoComplete="off"
      />

      {showDropdown && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
          {filteredClients.length > 0 ? (
            <>
              {filteredClients.map((client) => (
                <div
                  key={client.id}
                  onClick={() => handleSelectClient(client)}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  <div className="font-medium text-gray-900">{client.name}</div>
                  {client.email && (
                    <div className="text-xs text-gray-500">{client.email}</div>
                  )}
                  {client.phone && (
                    <div className="text-xs text-gray-500">{client.phone}</div>
                  )}
                </div>
              ))}
              <div
                onClick={handleCreateNew}
                className="px-4 py-2 border-t border-gray-200 hover:bg-blue-50 cursor-pointer text-blue-600 font-medium flex items-center"
              >
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Add New Client "{searchTerm}"
              </div>
            </>
          ) : (
            <div
              onClick={handleCreateNew}
              className="px-4 py-3 hover:bg-blue-50 cursor-pointer text-blue-600 font-medium flex items-center"
            >
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Add New Client "{searchTerm}"
            </div>
          )}
        </div>
      )}
    </div>
  )
}
