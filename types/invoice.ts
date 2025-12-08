export interface Invoice {
  id: string
  userId: string
  clientName: string
  clientEmail?: string
  clientPhone?: string
  clientWhatsapp?: string
  invoiceNumber: string
  amount: number
  currency?: 'INR' | 'USD' | 'EUR' | 'GBP'
  dueDate: string
  status: 'Paid' | 'Pending' | 'Overdue'
  items: InvoiceItem[]
  notes?: string
  paymentLink?: string
  createdAt: string
  updatedAt: string
}

export interface InvoiceItem {
  description: string
  quantity: number
  rate: number
  amount: number
}

export interface ClientResponse {
  id: string
  userId: string
  invoiceId: string
  channel: 'WhatsApp' | 'Email' | 'SMS'
  message: string
  responseType?: 'PAID' | 'QUERY' | 'COMPLAINT' | 'OTHER'
  createdAt: string
}
