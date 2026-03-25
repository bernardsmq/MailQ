'use client'

import { useRouter, useSearchParams } from 'next/navigation'

const statuses = [
  { value: 'all', label: 'All' },
  { value: 'overdue', label: 'Overdue' },
  { value: 'due_soon', label: 'Due Soon' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'paid', label: 'Paid' },
]

export function InvoiceFilters({ currentStatus }: { currentStatus?: string }) {
  const router = useRouter()
  const active = currentStatus || 'all'

  return (
    <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
      {statuses.map(s => (
        <button
          key={s.value}
          onClick={() => router.push(`/invoices${s.value !== 'all' ? `?status=${s.value}` : ''}`)}
          className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
            active === s.value
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          {s.label}
        </button>
      ))}
    </div>
  )
}
