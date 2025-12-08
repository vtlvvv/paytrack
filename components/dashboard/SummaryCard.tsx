'use client'

import { Currency, MetricType } from '@/types'

interface SummaryCardProps {
  title: string
  amount: number
  currency: Currency
  type: MetricType
  description: string
  onClick: () => void
}

export default function SummaryCard({
  title,
  amount,
  currency,
  type,
  description,
  onClick,
}: SummaryCardProps) {
  const formatCurrency = (value: number, curr: Currency): string => {
    const symbols: Record<Currency, string> = {
      INR: '₹',
      USD: '$',
      EUR: '€',
      GBP: '£',
    }

    const formatted = new Intl.NumberFormat('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)

    return `${symbols[curr]}${formatted}`
  }

  const getColorClasses = (metricType: MetricType) => {
    switch (metricType) {
      case 'outstanding':
        return {
          bg: 'bg-blue-100',
          text: 'text-blue-600',
          iconBg: 'bg-blue-100',
          iconText: 'text-blue-600',
          amountText: 'text-gray-900',
        }
      case 'overdue':
        return {
          bg: 'bg-red-100',
          text: 'text-red-600',
          iconBg: 'bg-red-100',
          iconText: 'text-red-600',
          amountText: 'text-red-600',
        }
      case 'collected':
        return {
          bg: 'bg-green-100',
          text: 'text-green-600',
          iconBg: 'bg-green-100',
          iconText: 'text-green-600',
          amountText: 'text-green-600',
        }
    }
  }

  const getIcon = (metricType: MetricType) => {
    switch (metricType) {
      case 'outstanding':
        return (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        )
      case 'overdue':
        return (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        )
      case 'collected':
        return (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        )
    }
  }

  const colors = getColorClasses(type)

  return (
    <button
      onClick={onClick}
      className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow text-left w-full"
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className={`text-3xl font-bold mt-2 ${colors.amountText}`}>
            {formatCurrency(amount, currency)}
          </p>
        </div>
        <div
          className={`w-12 h-12 ${colors.iconBg} rounded-full flex items-center justify-center flex-shrink-0`}
        >
          <span className={colors.iconText}>{getIcon(type)}</span>
        </div>
      </div>
      <p className="text-sm text-gray-500 mt-4">{description}</p>
    </button>
  )
}
