export const dynamic = 'force-dynamic'

import { Header } from '@/components/layout/header'
import { prisma } from '@/lib/prisma'
import { formatCurrency, formatDate, formatRelativeDate, getInitials } from '@/lib/utils'
import { DashboardCharts } from './charts'
import { AlertTriangle, CheckCircle, Clock, DollarSign, FileText, RefreshCw, Mail, TrendingUp, Users } from 'lucide-react'
import Link from 'next/link'

function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { label: string; className: string }> = {
    upcoming: { label: 'Upcoming', className: 'bg-blue-100 text-blue-700' },
    due_soon: { label: 'Due Soon', className: 'bg-amber-100 text-amber-700' },
    overdue: { label: 'Overdue', className: 'bg-red-100 text-red-700' },
    paid: { label: 'Paid', className: 'bg-green-100 text-green-700' },
    active: { label: 'Active', className: 'bg-green-100 text-green-700' },
  }
  const c = config[status] || { label: status, className: 'bg-slate-100 text-slate-700' }
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${c.className}`}>{c.label}</span>
}

export default async function DashboardPage() {
  const workspace = await prisma.workspace.findFirst({ where: { slug: 'acme-corp' } })
  if (!workspace) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <p className="text-slate-500 mb-4">Database not seeded yet.</p>
          <p className="text-sm text-slate-400">Run: <code className="bg-slate-100 px-2 py-1 rounded">npm run db:seed</code></p>
        </div>
      </div>
    )
  }

  const [invoices, contracts, alerts, triageResults, contacts] = await Promise.all([
    prisma.invoiceRecord.findMany({ where: { workspaceId: workspace.id }, orderBy: { dueDate: 'asc' } }),
    prisma.contractRecord.findMany({ where: { workspaceId: workspace.id }, orderBy: { renewalDate: 'asc' } }),
    prisma.alert.findMany({ where: { workspaceId: workspace.id, dismissed: false }, orderBy: { createdAt: 'desc' }, take: 6 }),
    prisma.triageResult.findMany({ where: { workspaceId: workspace.id }, include: { thread: true }, take: 5 }),
    prisma.contactProfile.findMany({ where: { workspaceId: workspace.id }, take: 5 }),
  ])

  const overdueInvoices = invoices.filter(i => i.status === 'overdue')
  const dueSoonInvoices = invoices.filter(i => i.status === 'due_soon')
  const totalDue = [...overdueInvoices, ...dueSoonInvoices].reduce((sum, i) => sum + i.amount, 0)
  const mrr = contracts.filter(c => c.status === 'active').reduce((sum, c) => {
    if (c.billingCycle === 'monthly') return sum + c.amount
    if (c.billingCycle === 'annually') return sum + c.amount / 12
    return sum
  }, 0)
  const urgentEmails = triageResults.filter(t => t.priority === 'red').length
  const unreadAlerts = alerts.filter(a => !a.read).length

  const vendorSpend = invoices
    .filter(i => i.status !== 'ignored')
    .reduce((acc: Record<string, number>, inv) => {
      acc[inv.vendor] = (acc[inv.vendor] || 0) + inv.amount
      return acc
    }, {})

  const vendorData = Object.entries(vendorSpend)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, amount]) => ({ name, amount }))

  const upcomingRenewals = contracts
    .filter(c => c.renewalDate && c.status === 'active')
    .slice(0, 5)

  const dueSoonList = [...dueSoonInvoices, ...overdueInvoices]
    .sort((a, b) => (a.dueDate?.getTime() || 0) - (b.dueDate?.getTime() || 0))
    .slice(0, 5)

  return (
    <div>
      <Header title="Dashboard" subtitle="Acme Corp · Pro Plan" />

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Invoices Requiring Action"
            value={`${overdueInvoices.length + dueSoonInvoices.length}`}
            sub={formatCurrency(totalDue) + ' total'}
            icon={FileText}
            color="text-amber-600"
            bg="bg-amber-50"
            href="/invoices"
          />
          <StatCard
            title="Monthly Recurring Cost"
            value={formatCurrency(mrr)}
            sub={`${contracts.filter(c => c.status === 'active').length} active contracts`}
            icon={RefreshCw}
            color="text-indigo-600"
            bg="bg-indigo-50"
            href="/contracts"
          />
          <StatCard
            title="Urgent Emails"
            value={`${urgentEmails}`}
            sub="Red flag items"
            icon={Mail}
            color="text-red-600"
            bg="bg-red-50"
            href="/inbox"
          />
          <StatCard
            title="Unread Alerts"
            value={`${unreadAlerts}`}
            sub={`${alerts.length} total active`}
            icon={AlertTriangle}
            color="text-orange-600"
            bg="bg-orange-50"
            href="/alerts"
          />
        </div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left: invoices + renewals */}
          <div className="lg:col-span-2 space-y-6">
            {/* Invoices due soon */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                <div>
                  <h2 className="font-semibold text-slate-900">Invoices Requiring Attention</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Overdue and due soon</p>
                </div>
                <Link href="/invoices" className="text-xs text-indigo-600 hover:text-indigo-700 font-medium">View all</Link>
              </div>
              <div className="divide-y divide-slate-100">
                {dueSoonList.length === 0 ? (
                  <div className="px-6 py-8 text-center text-sm text-slate-500">All invoices up to date!</div>
                ) : (
                  dueSoonList.map(inv => (
                    <div key={inv.id} className="flex items-center gap-4 px-6 py-3.5 hover:bg-slate-50 transition-colors">
                      <div className="h-9 w-9 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold text-slate-600">{inv.vendor.substring(0, 2).toUpperCase()}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-slate-900 truncate">{inv.vendor}</div>
                        <div className="text-xs text-slate-500">{inv.invoiceNumber || 'No invoice #'}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-slate-900">{formatCurrency(inv.amount)}</div>
                        <div className="text-xs text-slate-500">Due {formatDate(inv.dueDate)}</div>
                      </div>
                      <StatusBadge status={inv.status} />
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Upcoming renewals */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                <div>
                  <h2 className="font-semibold text-slate-900">Upcoming Contract Renewals</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Next 6 months</p>
                </div>
                <Link href="/contracts" className="text-xs text-indigo-600 hover:text-indigo-700 font-medium">View all</Link>
              </div>
              <div className="divide-y divide-slate-100">
                {upcomingRenewals.map(c => {
                  const daysUntil = c.renewalDate
                    ? Math.ceil((c.renewalDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
                    : null
                  const urgency = daysUntil !== null ? (daysUntil <= 14 ? 'urgent' : daysUntil <= 30 ? 'warning' : 'normal') : 'normal'
                  return (
                    <div key={c.id} className="flex items-center gap-4 px-6 py-3.5 hover:bg-slate-50 transition-colors">
                      <div className="h-9 w-9 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold text-slate-600">{c.vendor.substring(0, 2).toUpperCase()}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-slate-900 truncate">{c.vendor}</div>
                        <div className="text-xs text-slate-500">{c.service}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-slate-900">{formatCurrency(c.amount)}/mo</div>
                        <div className={`text-xs font-medium ${urgency === 'urgent' ? 'text-red-600' : urgency === 'warning' ? 'text-amber-600' : 'text-slate-500'}`}>
                          {daysUntil !== null ? `${daysUntil}d` : '—'}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right: alerts + chart */}
          <div className="space-y-6">
            {/* Recent Alerts */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                <h2 className="font-semibold text-slate-900">Recent Alerts</h2>
                <Link href="/alerts" className="text-xs text-indigo-600 hover:text-indigo-700 font-medium">View all</Link>
              </div>
              <div className="divide-y divide-slate-100">
                {alerts.slice(0, 5).map(alert => (
                  <div key={alert.id} className="px-6 py-3.5">
                    <div className="flex items-start gap-2">
                      <div className={`mt-0.5 h-2 w-2 rounded-full flex-shrink-0 ${alert.severity === 'critical' ? 'bg-red-500' : alert.severity === 'warning' ? 'bg-amber-500' : 'bg-blue-500'}`} />
                      <div className="flex-1 min-w-0">
                        <p className={`text-xs font-medium truncate ${alert.read ? 'text-slate-500' : 'text-slate-900'}`}>{alert.title}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{formatRelativeDate(alert.createdAt)}</p>
                      </div>
                      {!alert.read && <div className="h-1.5 w-1.5 rounded-full bg-indigo-500 flex-shrink-0 mt-1" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Vendor spend chart */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
              <h2 className="font-semibold text-slate-900 mb-4">Vendor Spend</h2>
              <DashboardCharts vendorData={vendorData} />
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

function StatCard({
  title,
  value,
  sub,
  icon: Icon,
  color,
  bg,
  href,
}: {
  title: string
  value: string
  sub: string
  icon: React.ElementType
  color: string
  bg: string
  href: string
}) {
  return (
    <Link href={href} className="block bg-white rounded-xl border border-slate-200 shadow-sm p-5 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className={`h-9 w-9 rounded-lg ${bg} flex items-center justify-center`}>
          <Icon className={`h-5 w-5 ${color}`} />
        </div>
      </div>
      <div className="text-2xl font-bold text-slate-900">{value}</div>
      <div className="text-sm font-medium text-slate-700 mt-0.5">{title}</div>
      <div className="text-xs text-slate-400 mt-0.5">{sub}</div>
    </Link>
  )
}
