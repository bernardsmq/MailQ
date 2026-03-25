import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, formatDistance, isAfter, isBefore, addDays } from 'date-fns'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Currency formatting
export function formatCurrency(
  amount: number | string,
  currency: string = 'USD',
  locale: string = 'en-US'
): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount
  if (isNaN(num)) return '$0.00'

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency.toUpperCase(),
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num)
}

// Date formatting
export function formatDate(
  date: Date | string | null | undefined,
  fmt: string = 'MMM d, yyyy'
): string {
  if (!date) return '—'
  try {
    const d = typeof date === 'string' ? new Date(date) : date
    return format(d, fmt)
  } catch {
    return '—'
  }
}

export function formatRelativeDate(date: Date | string | null | undefined): string {
  if (!date) return '—'
  try {
    const d = typeof date === 'string' ? new Date(date) : date
    return formatDistance(d, new Date(), { addSuffix: true })
  } catch {
    return '—'
  }
}

// Text utilities
export function truncate(text: string, maxLength: number = 100): string {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength - 3) + '...'
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase()
}

export function titleCase(text: string): string {
  return text
    .split(' ')
    .map((word) => capitalize(word))
    .join(' ')
}

// Confidence color
export function calculateConfidenceColor(confidence: number): string {
  if (confidence >= 0.85) return 'text-green-600 bg-green-50'
  if (confidence >= 0.65) return 'text-yellow-600 bg-yellow-50'
  return 'text-red-600 bg-red-50'
}

export function confidenceLabel(confidence: number): string {
  if (confidence >= 0.85) return 'High'
  if (confidence >= 0.65) return 'Medium'
  return 'Low'
}

// Invoice due date status
export function getInvoiceDueDateStatus(dueDate: Date | string | null): {
  label: string
  color: string
  isUrgent: boolean
} {
  if (!dueDate) return { label: 'No due date', color: 'text-muted-foreground', isUrgent: false }

  const due = typeof dueDate === 'string' ? new Date(dueDate) : dueDate
  const now = new Date()
  const threeDaysFromNow = addDays(now, 3)
  const sevenDaysFromNow = addDays(now, 7)

  if (isBefore(due, now)) {
    return { label: 'Overdue', color: 'text-red-600', isUrgent: true }
  }
  if (isBefore(due, threeDaysFromNow)) {
    return { label: 'Due soon', color: 'text-orange-600', isUrgent: true }
  }
  if (isBefore(due, sevenDaysFromNow)) {
    return { label: 'Upcoming', color: 'text-yellow-600', isUrgent: false }
  }

  return {
    label: formatDate(due, 'MMM d'),
    color: 'text-muted-foreground',
    isUrgent: false,
  }
}

// Email parsing helpers
export function extractDomain(email: string): string {
  const match = email.match(/@([^@]+)$/)
  return match ? match[1] : ''
}

export function getInitials(name: string | null | undefined): string {
  if (!name) return '?'
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase()
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase()
}

// Number formatting
export function formatNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`
  return num.toString()
}

// Pagination
export function getPaginationMeta(total: number, page: number, limit: number) {
  const totalPages = Math.ceil(total / limit)
  return {
    total,
    page,
    limit,
    totalPages,
    hasNext: page < totalPages,
    hasPrev: page > 1,
  }
}

// URL helpers
export function buildQueryString(params: Record<string, string | number | boolean | undefined | null>): string {
  const filtered = Object.entries(params).filter(
    ([, v]) => v !== undefined && v !== null && v !== ''
  )
  if (filtered.length === 0) return ''
  return '?' + new URLSearchParams(filtered.map(([k, v]) => [k, String(v)])).toString()
}

// Encryption helpers (for token storage)
export function maskString(str: string, visibleChars: number = 4): string {
  if (str.length <= visibleChars) return str
  return '*'.repeat(str.length - visibleChars) + str.slice(-visibleChars)
}

// Array utilities
export function groupBy<T>(arr: T[], key: keyof T): Record<string, T[]> {
  return arr.reduce((acc, item) => {
    const groupKey = String(item[key])
    if (!acc[groupKey]) acc[groupKey] = []
    acc[groupKey].push(item)
    return acc
  }, {} as Record<string, T[]>)
}

export function uniqueBy<T>(arr: T[], key: keyof T): T[] {
  const seen = new Set<unknown>()
  return arr.filter((item) => {
    const k = item[key]
    if (seen.has(k)) return false
    seen.add(k)
    return true
  })
}

// Validation
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

// Generate a random color for avatars
const AVATAR_COLORS = [
  'bg-red-500',
  'bg-orange-500',
  'bg-amber-500',
  'bg-yellow-500',
  'bg-lime-500',
  'bg-green-500',
  'bg-emerald-500',
  'bg-teal-500',
  'bg-cyan-500',
  'bg-sky-500',
  'bg-blue-500',
  'bg-indigo-500',
  'bg-violet-500',
  'bg-purple-500',
  'bg-fuchsia-500',
  'bg-pink-500',
]

export function getAvatarColor(identifier: string): string {
  let hash = 0
  for (let i = 0; i < identifier.length; i++) {
    hash = identifier.charCodeAt(i) + ((hash << 5) - hash)
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]
}

// Sleep utility for retries
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// API response helpers
export function apiSuccess<T>(data: T, message?: string) {
  return { success: true, data, message }
}

export function apiError(message: string, code?: string, status: number = 400) {
  return { success: false, error: { message, code }, status }
}
