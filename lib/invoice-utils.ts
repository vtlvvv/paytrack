/**
 * Invoice utility functions for status management and calculations
 */

/**
 * Get the current date in IST timezone (YYYY-MM-DD format)
 */
export function getCurrentDateIST(): string {
  const now = new Date()
  // Convert to IST (UTC+5:30)
  const istOffset = 5.5 * 60 * 60 * 1000 // 5 hours 30 minutes in milliseconds
  const istDate = new Date(now.getTime() + istOffset)
  return istDate.toISOString().split('T')[0]
}

/**
 * Calculate the correct status for an invoice based on its due date and current status
 * @param currentStatus - The current status from the database
 * @param dueDate - The due date of the invoice (YYYY-MM-DD format)
 * @returns The correct status ('Paid' | 'Pending' | 'Overdue')
 */
export function calculateInvoiceStatus(
  currentStatus: string,
  dueDate: string
): 'Paid' | 'Pending' | 'Overdue' {
  // If already paid, status doesn't change
  if (currentStatus === 'Paid') {
    return 'Paid'
  }

  const today = getCurrentDateIST()
  
  // If due date is in the past, mark as overdue
  if (dueDate < today) {
    return 'Overdue'
  }

  // Otherwise, it's pending
  return 'Pending'
}

/**
 * Check if an invoice needs status update
 * @param currentStatus - The current status from the database
 * @param dueDate - The due date of the invoice
 * @returns true if status needs to be updated
 */
export function needsStatusUpdate(
  currentStatus: string,
  dueDate: string
): boolean {
  const correctStatus = calculateInvoiceStatus(currentStatus, dueDate)
  return currentStatus !== correctStatus
}

/**
 * Format a date string for display
 * @param dateString - ISO date string
 * @returns Formatted date string
 */
export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

/**
 * Check if a date is in the past (compared to IST timezone)
 * @param dateString - Date string in YYYY-MM-DD format
 * @returns true if the date is in the past
 */
export function isDateInPast(dateString: string): boolean {
  const today = getCurrentDateIST()
  return dateString < today
}
