export const dynamic = 'force-dynamic'

import { Header } from '@/components/layout/header'
import { prisma } from '@/lib/prisma'
import { formatCurrency, formatDate } from '@/lib/utils'
import { AlertTriangle, TrendingUp, Calendar, RefreshCw } from 'lucide-react'

function UrgencyBadge({ daysUntil }: { daysUntil: number | null }) {
  if (daysUntil === null) return <span className="text-slate-400 text-xs">—</span>
  if (daysUntil <= 0) return <span className="bg-red-100 text-red-700 rounded-full px-2 py-0.5 text-xs font-medium">Expired</span>
  if (daysUntil <= 14) return <span className="bg-red-100 text-red-700 rounded-full px-2 py-0.5 text-xs font-semibold animate-pulse">{daysUntil}d URGENT</span>
  if (daysUntil <= 30) return <span className="bg-amber-100 text-amber-700 rounded-full px-2 py-0.5 text-xs font-medium">{daysUntil}d</span>
  if (daysUntil <= 60) return <span className="bg-blue-100 text-blue-700 rounded-full px-2 py-0.5 text-xs font-medium">{daysUntil}d</span>
  return <span className="text-slate-500 text-xs">{daysUntil}d</span>
}

export default async function ContractsPage() {
  const workspace = await prisma.workspace.findFirst({ where: { slug: 'acme-corp' } })
  if (!workspace) return <div className="p-6">Run npm run db:seed first</div>

  const contracts = await prisma.contractRecord.findMany({
    where: { workspaceId: workspace.id },
    include: { renewalAlerts: true },
    orderBy: { renewalDate: 'asc' },
  })

  const now = new Date()
  const mrr = contracts
    .filter(c => c.status === 'active')
    .reduce((sum, c) => {
      if (c.billingCycle === 'monthly') return sum + c.amount
      if (c.billingCycle === 'annually') return sum + c.amount / 12
      if (c.billingCycle === 'quarterly') return sum + c.amount / 3
      return sum
    }, 0)

  const arr = mrr * 12

  const renewingIn30 = contracts.filter(c => {
    if (!c.renewalDate) return false
    const days = Math.ceil((c.renewalDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    return days >= 0 && days <= 30
  })

  return (
    <div>
      <Header title="Contract & Renewal Tracker" subtitle="Track every SaaS subscription and contract" />
      <div className="p-6 space-y-6">
        {/* Summary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-indigo-200 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-4 w-4 text-indigo-500" />
              <span className="text-sm font-medium text-slate-600">Monthly Recurring Cost</span>
            </div>
            <div className="text-2xl font-bold text-indigo-600">{formatCurrency(mrr)}</div>
            <div className="text-xs text-slate-400 mt-0.5">{formatCurrency(arr)} annually</div>
          </div>
          <div className="bg-white rounded-xl border border-amber-200 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              <span className="text-sm font-medium text-slate-600">Renewing in 30 Days</span>
            </div>
            <div className="text-2xl font-bold text-amber-600">{renewingIn30.length}</div>
            <div className="text-xs text-slate-400 mt-0.5">{formatCurrency(renewingIn30.reduce((s, c) => s + c.amount, 0))}/mo combined</div>
          </div>
          <div className="bg-white rounded-xl border border-green-200 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <RefreshCw className="h-4 w-4 text-green-500" />
              <span className="text-sm font-medium text-slate-600">Active Contracts</span>
            </div>
            <div className="text-2xl font-bold text-green-600">{contracts.filter(c => c.status === 'active').length}</div>
            <div className="text-xs text-slate-400 mt-0.5">Across {new Set(contracts.map(c => c.vendor)).size} vendors</div>
          </div>
        </div>

        {/* Hidden cost insight */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-bold">AI</span>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">AI Cost Insight</h3>
              <p className="text-sm text-slate-600">
                Your <strong>HubSpot</strong> contract renews in <strong className="text-red-600">12 days</strong> with cancellation window closing in <strong className="text-red-600">5 days</strong>.
                This is your last chance to negotiate or cancel before auto-renewal. Combined with Slack (23d) and Salesforce (45d),
                you have <strong>{formatCurrency(mrr * 12)}</strong> in annual SaaS spend up for review this quarter.
              </p>
            </div>
          </div>
        </div>

        {/* Contracts table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h2 className="font-semibold text-slate-900">All Contracts</h2>
            <p className="text-xs text-slate-500">{contracts.length} active subscriptions and contracts</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Vendor / Service</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Billing</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Renewal Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Cancel By</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Owner</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Annual Cost</th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">Renewal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {contracts.map(c => {
                  const daysUntilRenewal = c.renewalDate
                    ? Math.ceil((c.renewalDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
                    : null
                  const annualCost = c.billingCycle === 'monthly' ? c.amount * 12
                    : c.billingCycle === 'annually' ? c.amount
                    : c.billingCycle === 'quarterly' ? c.amount * 4
                    : c.amount

                  const isUrgent = daysUntilRenewal !== null && daysUntilRenewal <= 14

                  return (
                    <tr key={c.id} className={`hover:bg-slate-50 transition-colors ${isUrgent ? 'bg-red-50/20' : ''}`}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
                            <span className="text-xs font-bold text-slate-600">{c.vendor.substring(0, 2).toUpperCase()}</span>
                          </div>
                          <div>
                            <div className="text-sm font-medium text-slate-900">{c.vendor}</div>
                            <div className="text-xs text-slate-500">{c.service}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-slate-900 text-right">{formatCurrency(c.amount)}</td>
                      <td className="px-6 py-4">
                        <span className="text-xs bg-slate-100 text-slate-600 rounded px-2 py-0.5 capitalize">{c.billingCycle}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-slate-700">{formatDate(c.renewalDate)}</div>
                      </td>
                      <td className="px-6 py-4">
                        {c.cancellationDeadline ? (
                          <div className={`text-sm ${Math.ceil((c.cancellationDeadline.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)) <= 7 ? 'text-red-600 font-semibold' : 'text-slate-600'}`}>
                            {formatDate(c.cancellationDeadline)}
                          </div>
                        ) : '—'}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">{c.ownerName || '—'}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-slate-800 text-right">{formatCurrency(annualCost)}</td>
                      <td className="px-6 py-4 text-center">
                        <UrgencyBadge daysUntil={daysUntilRenewal} />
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
