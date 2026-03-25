export const dynamic = 'force-dynamic'

import { Header } from '@/components/layout/header'
import { prisma } from '@/lib/prisma'
import { formatCurrency, formatDate, formatRelativeDate } from '@/lib/utils'
import { InvoiceFilters } from './filters'
import { DollarSign, AlertTriangle, Clock, CheckCircle, TrendingUp } from 'lucide-react'

function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { label: string; className: string }> = {
    upcoming: { label: 'Upcoming', className: 'bg-blue-100 text-blue-700 border border-blue-200' },
    due_soon: { label: 'Due Soon', className: 'bg-amber-100 text-amber-700 border border-amber-200' },
    overdue: { label: 'Overdue', className: 'bg-red-100 text-red-700 border border-red-200' },
    paid: { label: 'Paid', className: 'bg-green-100 text-green-700 border border-green-200' },
    ignored: { label: 'Ignored', className: 'bg-slate-100 text-slate-500 border border-slate-200' },
  }
  const c = config[status] || { label: status, className: 'bg-slate-100 text-slate-600' }
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${c.className}`}>
      {c.label}
    </span>
  )
}

function ConfidenceBadge({ score }: { score: number }) {
  const pct = Math.round(score * 100)
  const color = pct >= 85 ? 'text-green-600 bg-green-50' : pct >= 65 ? 'text-amber-600 bg-amber-50' : 'text-red-600 bg-red-50'
  return (
    <span className={`inline-flex items-center rounded px-1.5 py-0.5 text-xs font-mono ${color}`}>
      {pct}%
    </span>
  )
}

export default async function InvoicesPage({
  searchParams,
}: {
  searchParams: { status?: string }
}) {
  const workspace = await prisma.workspace.findFirst({ where: { slug: 'acme-corp' } })
  if (!workspace) return <div className="p-6">Run npm run db:seed first</div>

  const statusFilter = searchParams.status
  const invoices = await prisma.invoiceRecord.findMany({
    where: {
      workspaceId: workspace.id,
      ...(statusFilter && statusFilter !== 'all' ? { status: statusFilter } : {}),
    },
    orderBy: [{ status: 'asc' }, { dueDate: 'asc' }],
  })

  const allInvoices = await prisma.invoiceRecord.findMany({ where: { workspaceId: workspace.id } })
  const overdue = allInvoices.filter(i => i.status === 'overdue')
  const dueSoon = allInvoices.filter(i => i.status === 'due_soon')
  const paid = allInvoices.filter(i => i.status === 'paid')
  const totalDue = [...overdue, ...dueSoon].reduce((s, i) => s + i.amount, 0)
  const totalPaid = paid.reduce((s, i) => s + i.amount, 0)

  return (
    <div>
      <Header title="Invoice Intelligence" subtitle="AI-extracted invoices from your inbox" />
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-red-200 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-red-500" />
              <span className="text-sm font-medium text-slate-600">Overdue</span>
            </div>
            <div className="text-2xl font-bold text-red-600">{overdue.length}</div>
            <div className="text-xs text-slate-400">{formatCurrency(overdue.reduce((s, i) => s + i.amount, 0))}</div>
          </div>
          <div className="bg-white rounded-xl border border-amber-200 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-amber-500" />
              <span className="text-sm font-medium text-slate-600">Due Soon</span>
            </div>
            <div className="text-2xl font-bold text-amber-600">{dueSoon.length}</div>
            <div className="text-xs text-slate-400">{formatCurrency(dueSoon.reduce((s, i) => s + i.amount, 0))}</div>
          </div>
          <div className="bg-white rounded-xl border border-green-200 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span className="text-sm font-medium text-slate-600">Paid</span>
            </div>
            <div className="text-2xl font-bold text-green-600">{paid.length}</div>
            <div className="text-xs text-slate-400">{formatCurrency(totalPaid)}</div>
          </div>
          <div className="bg-white rounded-xl border border-indigo-200 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="h-4 w-4 text-indigo-500" />
              <span className="text-sm font-medium text-slate-600">Action Required</span>
            </div>
            <div className="text-2xl font-bold text-indigo-600">{formatCurrency(totalDue)}</div>
            <div className="text-xs text-slate-400">{overdue.length + dueSoon.length} invoices</div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-6 py-4 border-b border-slate-100">
            <div>
              <h2 className="font-semibold text-slate-900">All Invoices</h2>
              <p className="text-xs text-slate-500">{invoices.length} invoices{statusFilter && statusFilter !== 'all' ? ` · filtered by ${statusFilter}` : ''}</p>
            </div>
            <InvoiceFilters currentStatus={statusFilter} />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Vendor</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Invoice #</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Due Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">AI Confidence</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Notes</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {invoices.map(inv => {
                  const isUrgent = inv.status === 'overdue' || inv.status === 'due_soon'
                  return (
                    <tr key={inv.id} className={`hover:bg-slate-50 transition-colors ${isUrgent ? 'bg-red-50/30' : ''}`}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
                            <span className="text-xs font-bold text-slate-600">{inv.vendor.substring(0, 2).toUpperCase()}</span>
                          </div>
                          <span className="text-sm font-medium text-slate-900">{inv.vendor}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500 font-mono">{inv.invoiceNumber || '—'}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-slate-900 text-right">{formatCurrency(inv.amount)}</td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-slate-700">{formatDate(inv.dueDate)}</div>
                        {inv.dueDate && (
                          <div className={`text-xs ${inv.status === 'overdue' ? 'text-red-500' : inv.status === 'due_soon' ? 'text-amber-500' : 'text-slate-400'}`}>
                            {formatRelativeDate(inv.dueDate)}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4"><StatusBadge status={inv.status} /></td>
                      <td className="px-6 py-4 text-center"><ConfidenceBadge score={inv.confidenceScore} /></td>
                      <td className="px-6 py-4">
                        <span className="text-xs text-slate-400 line-clamp-1">{inv.notes || inv.evidenceText?.substring(0, 50) || '—'}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-1.5">
                          {inv.status !== 'paid' && (
                            <button className="rounded px-2.5 py-1 text-xs font-medium bg-green-100 text-green-700 hover:bg-green-200 transition-colors">
                              Mark Paid
                            </button>
                          )}
                          {(inv.status === 'due_soon' || inv.status === 'overdue') && (
                            <button className="rounded px-2.5 py-1 text-xs font-medium bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition-colors">
                              Approve
                            </button>
                          )}
                          <button className="rounded px-2.5 py-1 text-xs font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">
                            Edit
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
