'use client'

import SummaryCard from './SummaryCard'
import { DashboardCardsProps } from '@/types'

export default function DashboardCards({
  metrics,
  currency,
  onCardClick,
}: DashboardCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <SummaryCard
        title="Outstanding"
        amount={metrics.outstanding}
        currency={currency}
        type="outstanding"
        description="Unpaid invoices"
        onClick={() => onCardClick('outstanding')}
      />

      <SummaryCard
        title="Overdue"
        amount={metrics.overdue}
        currency={currency}
        type="overdue"
        description="Past due date"
        onClick={() => onCardClick('overdue')}
      />

      <SummaryCard
        title="Collected This Month"
        amount={metrics.collected}
        currency={currency}
        type="collected"
        description="Sum of all payments received this month"
        onClick={() => onCardClick('collected')}
      />
    </div>
  )
}
