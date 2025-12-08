/**
 * Feature: dashboard-sidebar, Property 1: Sidebar structure consistency
 * 
 * Property: For any authenticated user viewing the dashboard, the sidebar should be 
 * rendered in the DOM and contain both Profile and Settings sections as distinct elements.
 * 
 * Validates: Requirements 1.1, 1.2
 */

import { render, screen, waitFor } from '@testing-library/react'
import * as fc from 'fast-check'
import Sidebar from '../Sidebar'
import { supabase } from '@/lib/supabase'

// Mock Supabase
jest.mock('@/lib/supabase', () => ({
  supabase: {
    auth: {
      getSession: jest.fn(),
      signOut: jest.fn(),
    },
    from: jest.fn(),
  },
}))

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}))

describe('Sidebar Structure Property Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  /**
   * Property 1: Sidebar structure consistency
   * For any authenticated user state, the sidebar should always render with both
   * Profile and Settings sections
   */
  it('should always render Profile and Settings sections for any authenticated user', async () => {
    await fc.assert(
      fc.asyncProperty(
        // Generate random user data
        fc.record({
          userId: fc.uuid(),
          businessName: fc.string({ minLength: 1, maxLength: 50 }).filter(s => s.trim().length > 0),
          email: fc.emailAddress(),
          phone: fc.string({ minLength: 10, maxLength: 15 }).filter(s => s.trim().length > 0),
        }),
        async (userData) => {
          // Mock authenticated session
          ;(supabase.auth.getSession as jest.Mock).mockResolvedValue({
            data: {
              session: {
                user: {
                  id: userData.userId,
                  email: userData.email,
                  user_metadata: {
                    business_name: userData.businessName,
                    phone: userData.phone,
                  },
                },
              },
            },
          })

          // Mock database query
          ;(supabase.from as jest.Mock).mockReturnValue({
            select: jest.fn().mockReturnValue({
              eq: jest.fn().mockReturnValue({
                single: jest.fn().mockResolvedValue({
                  data: {
                    business_name: userData.businessName,
                    email: userData.email,
                    phone: userData.phone,
                  },
                  error: null,
                }),
              }),
            }),
          })

          // Render sidebar
          const { container, unmount } = render(<Sidebar />)

          // Wait for data to load
          await waitFor(() => {
            const sidebar = container.querySelector('aside')
            expect(sidebar).toBeInTheDocument()
          })

          // Property assertion: Both sections must exist
          const profileSections = container.querySelectorAll('h2')
          const profileText = Array.from(profileSections).find(h2 => h2.textContent === 'Profile')
          const settingsText = Array.from(profileSections).find(h2 => h2.textContent === 'Settings')

          expect(profileText).toBeTruthy()
          expect(settingsText).toBeTruthy()

          // Verify sidebar is rendered
          const sidebar = container.querySelector('aside')
          expect(sidebar).toBeInTheDocument()

          // Clean up
          unmount()
        }
      ),
      { numRuns: 100 } // Run 100 iterations as specified in design
    )
  })

  /**
   * Unit test: Verify Profile section displays user data
   */
  it('should display user profile data in Profile section', async () => {
    const mockUserData = {
      userId: '123',
      businessName: 'Test Business',
      email: 'test@example.com',
      phone: '1234567890',
    }

    ;(supabase.auth.getSession as jest.Mock).mockResolvedValue({
      data: {
        session: {
          user: {
            id: mockUserData.userId,
            email: mockUserData.email,
            user_metadata: {
              business_name: mockUserData.businessName,
              phone: mockUserData.phone,
            },
          },
        },
      },
    })

    ;(supabase.from as jest.Mock).mockReturnValue({
      select: jest.fn().mockReturnValue({
        eq: jest.fn().mockReturnValue({
          single: jest.fn().mockResolvedValue({
            data: {
              business_name: mockUserData.businessName,
              email: mockUserData.email,
              phone: mockUserData.phone,
            },
            error: null,
          }),
        }),
      }),
    })

    render(<Sidebar />)

    await waitFor(() => {
      expect(screen.getByText(mockUserData.businessName)).toBeInTheDocument()
      expect(screen.getByText(mockUserData.email)).toBeInTheDocument()
      expect(screen.getByText(mockUserData.phone)).toBeInTheDocument()
    })
  })

  /**
   * Unit test: Verify Settings section has logout button
   */
  it('should display logout button in Settings section', () => {
    ;(supabase.auth.getSession as jest.Mock).mockResolvedValue({
      data: { session: null },
    })

    render(<Sidebar />)

    const logoutButton = screen.getByRole('button', { name: /logout/i })
    expect(logoutButton).toBeInTheDocument()
  })
})
