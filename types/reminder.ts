export interface Reminder {
  id: string
  userId: string
  invoiceId: string
  clientName: string
  reminderType: string
  channels: string[]
  scheduledFor: string
  sent: boolean
  sentAt?: string
  deliveryStatus?: string
  opened?: boolean
  read?: boolean
  createdAt: string
}
