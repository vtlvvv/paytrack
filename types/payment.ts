export interface Payment {
  id: string
  userId: string
  invoiceId: string
  amount: number
  paymentDate: string
  paymentMethod?: string
  transactionId?: string
  notes?: string
  createdAt: string
}
