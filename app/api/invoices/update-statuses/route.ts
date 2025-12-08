import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

/**
 * Get current date in IST timezone (YYYY-MM-DD format)
 */
function getCurrentDateIST(): string {
  const now = new Date()
  const istOffset = 5.5 * 60 * 60 * 1000
  const istDate = new Date(now.getTime() + istOffset)
  return istDate.toISOString().split('T')[0]
}

export async function POST(request: NextRequest) {
  try {
    // Get the authorization header
    const authHeader = request.headers.get('authorization')
    if (!authHeader) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Create Supabase client with the user's token
    const token = authHeader.replace('Bearer ', '')
    const supabase = createClient(supabaseUrl, supabaseServiceKey)

    // Get the current user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser(token)

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const today = getCurrentDateIST()

    // Find all non-paid invoices with due dates in the past that are marked as Pending
    const { data: overdueInvoices, error: fetchError } = await supabase
      .from('invoices')
      .select('id, due_date, status')
      .eq('user_id', user.id)
      .neq('status', 'Paid')
      .eq('status', 'Pending')
      .lt('due_date', today)

    if (fetchError) {
      console.error('Error fetching invoices:', fetchError)
      return NextResponse.json(
        { error: 'Failed to fetch invoices' },
        { status: 500 }
      )
    }

    if (!overdueInvoices || overdueInvoices.length === 0) {
      return NextResponse.json({
        message: 'No invoices need status update',
        updated: 0,
      })
    }

    // Update all overdue invoices
    const invoiceIds = overdueInvoices.map((inv) => inv.id)
    
    const { error: updateError } = await supabase
      .from('invoices')
      .update({ 
        status: 'Overdue',
        updated_at: new Date().toISOString()
      })
      .in('id', invoiceIds)

    if (updateError) {
      console.error('Error updating invoices:', updateError)
      return NextResponse.json(
        { error: 'Failed to update invoice statuses' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: 'Invoice statuses updated successfully',
      updated: invoiceIds.length,
      invoiceIds,
    })
  } catch (error) {
    console.error('Error in POST /api/invoices/update-statuses:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
