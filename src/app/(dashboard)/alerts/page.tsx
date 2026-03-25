export const dynamic = 'force-dynamic'

import { Header } from '@/components/layout/header'
import { prisma } from '@/lib/prisma'
import { formatRelativeDate } from '@/lib/utils'
import { AlertCircle, AlertTriangle, Info, Bell, CheckCheck } from 'lucide-react'

function SeverityIcon({ severity }: { severity: string }) {
  if (severity === 'critical') return <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
  if (severity === 'warning') return <AlertTriangle className="h-5 w-5 text-amber-500 flex-shrink-0" />
  return <Info className="h-5 w-5 text-blue-500 flex-shrink-0" />
}

function TypeBadge({ type }: { type: string }) {
  const labels: Record<string, { label: string; color: string }> = {
    red_flag: { label: 'Red Flag', color: 'bg-red-100 text-red-700' },
    churn_risk: { label: 'Churn Risk', color: 'bg-red-100 text-red-700' },
    invoice_due: { label: 'Invoice Due', color: 'bg-amber-100 text-amber-700' },
    invoice_overdue: { label: 'Overdue', color: 'bg-red-100 text-red-700' },
    renewal_upcoming: { label: 'Renewal', color: 'bg-blue-100 text-blue-700' },
    payment_failed: { label: 'Payment Failed', color: 'bg-red-100 text-red-700' },
  }
  const c = labels[type] || { label: type, color: 'bg-slate-100 text-slate-600' }
  return <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${c.color}`}>{c.label}</span>
}

export default async function AlertsPage() {
  const workspace = await prisma.workspace.findFirst({ where: { slug: 'acme-corp' } })
  if (!workspace) return <div className="p-6">Run npm run db:seed first</div>

  const alerts = await prisma.alert.findMany({
    where: { workspaceId: workspace.id, dismissed: false },
    orderBy: [{ read: 'asc' }, { createdAt: 'desc' }],
  })

  const critical = alerts.filter(a => a.severity === 'critical')
  const warning = alerts.filter(a => a.severity === 'warning')
  const info = alerts.filter(a => a.severity === 'info')
  const unread = alerts.filter(a => !a.read)

  return (
    <div>
      <Header title="Alerts Center" subtitle={`${unread.length} unread alerts`} />
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm text-center">
            <div className="text-2xl font-bold text-slate-900">{unread.length}</div>
            <div className="text-xs text-slate-500 mt-0.5">Unread</div>
          </div>
          <div className="bg-white rounded-xl border border-red-200 p-4 shadow-sm text-center">
            <div className="text-2xl font-bold text-red-600">{critical.length}</div>
            <div className="text-xs text-slate-500 mt-0.5">Critical</div>
          </div>
          <div className="bg-white rounded-xl border border-amber-200 p-4 shadow-sm text-center">
            <div className="text-2xl font-bold text-amber-600">{warning.length}</div>
            <div className="text-xs text-slate-500 mt-0.5">Warning</div>
          </div>
          <div className="bg-white rounded-xl border border-blue-200 p-4 shadow-sm text-center">
            <div className="text-2xl font-bold text-blue-600">{info.length}</div>
            <div className="text-xs text-slate-500 mt-0.5">Info</div>
          </div>
        </div>

        {/* Alerts list */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <h2 className="font-semibold text-slate-900">All Alerts</h2>
            <button className="flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-700 font-medium">
              <CheckCheck className="h-3.5 w-3.5" />
              Mark all read
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {alerts.length === 0 && (
              <div className="px-6 py-12 text-center">
                <Bell className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-500">No alerts</p>
              </div>
            )}
            {alerts.map(alert => (
              <div
                key={alert.id}
                className={`flex items-start gap-4 px-6 py-4 hover:bg-slate-50 transition-colors ${!alert.read ? 'bg-blue-50/30' : ''}`}
              >
                <SeverityIcon severity={alert.severity} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-sm font-medium ${!alert.read ? 'text-slate-900' : 'text-slate-700'}`}>
                          {alert.title}
                        </span>
                        {!alert.read && <div className="h-2 w-2 rounded-full bg-indigo-500 flex-shrink-0" />}
                      </div>
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <TypeBadge type={alert.type} />
                        <span className="text-xs text-slate-400">{formatRelativeDate(alert.createdAt)}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {!alert.read && (
                        <button className="text-xs text-slate-500 hover:text-slate-700 rounded px-2 py-1 bg-slate-100 hover:bg-slate-200 transition-colors">
                          Mark read
                        </button>
                      )}
                      <button className="text-xs text-slate-400 hover:text-slate-600 rounded px-2 py-1 hover:bg-slate-100 transition-colors">
                        Dismiss
                      </button>
                    </div>
                  </div>
                  {alert.body && (
                    <p className="text-sm text-slate-600 mt-2">{alert.body}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
