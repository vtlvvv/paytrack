import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  // Mock reminders data
  const reminders = [
    {
      id: '1',
      invoiceNumber: 'INV-2025-001',
      clientName: 'Acme Corp',
      scheduledDate: '2025-12-10T10:00:00',
      channels: ['WhatsApp', 'Email'],
      status: 'Pending',
      escalationLevel: 1,
      invoiceId: 'inv-1',
    },
    {
      id: '2',
      invoiceNumber: 'INV-2025-002',
      clientName: 'Raja Industries',
      scheduledDate: '2025-12-08T14:30:00',
      channels: ['Email'],
      status: 'Sent',
      escalationLevel: 2,
      invoiceId: 'inv-2',
    },
    {
      id: '3',
      invoiceNumber: 'INV-2025-003',
      clientName: 'Tech Solutions',
      scheduledDate: '2025-12-07T09:00:00',
      channels: ['WhatsApp', 'SMS'],
      status: 'Failed',
      escalationLevel: 1,
      invoiceId: 'inv-3',
    },
    {
      id: '4',
      invoiceNumber: 'INV-2025-004',
      clientName: 'Global Enterprises',
      scheduledDate: '2025-12-12T16:00:00',
      channels: ['Email', 'SMS'],
      status: 'Pending',
      escalationLevel: 3,
      invoiceId: 'inv-4',
    },
    {
      id: '5',
      invoiceNumber: 'INV-2025-005',
      clientName: 'Startup Inc',
      scheduledDate: '2025-12-06T11:00:00',
      channels: ['WhatsApp'],
      status: 'Sent',
      escalationLevel: 1,
      invoiceId: 'inv-5',
    },
    {
      id: '6',
      invoiceNumber: 'INV-2025-006',
      clientName: 'Digital Agency',
      scheduledDate: '2025-12-15T09:30:00',
      channels: ['Email', 'WhatsApp'],
      status: 'Pending',
      escalationLevel: 2,
      invoiceId: 'inv-6',
    },
    {
      id: '7',
      invoiceNumber: 'INV-2025-007',
      clientName: 'Consulting Group',
      scheduledDate: '2025-12-05T15:00:00',
      channels: ['SMS'],
      status: 'Sent',
      escalationLevel: 1,
      invoiceId: 'inv-7',
    },
    {
      id: '8',
      invoiceNumber: 'INV-2025-008',
      clientName: 'Manufacturing Co',
      scheduledDate: '2025-12-09T12:00:00',
      channels: ['WhatsApp', 'Email', 'SMS'],
      status: 'Failed',
      escalationLevel: 3,
      invoiceId: 'inv-8',
    },
  ]

  return NextResponse.json({
    reminders,
    total: reminders.length,
  })
}
