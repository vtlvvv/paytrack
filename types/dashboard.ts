export interface DashboardMetrics {
  outstanding: number
  overdue: number
  collected: number
  invoicesSentThisMonth: number
  averagePaymentTime: number
}

export type MetricType = 'outstanding' | 'overdue' | 'collected'
