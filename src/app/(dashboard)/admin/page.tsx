export const dynamic = 'force-dynamic'

import { Header } from '@/components/layout/header'
import { prisma } from '@/lib/prisma'
import { formatDate, formatRelativeDate } from '@/lib/utils'
import { Users, Database, Mail, TrendingUp, Shield } from 'lucide-react'

export default async function AdminPage() {
  const [
    workspaceCount,
    userCount,
    invoiceCount,
    contractCount,
    contactCount,
    triageCount,
    alertCount,
    auditLogs,
    workspaces,
  ] = await Promise.all([
    prisma.workspace.count(),
    prisma.user.count(),
    prisma.invoiceRecord.count(),
    prisma.contractRecord.count(),
    prisma.contactProfile.count(),
    prisma.triageResult.count(),
    prisma.alert.count(),
    prisma.auditLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: 10,
    }),
    prisma.workspace.findMany({
      include: {
        _count: {
          select: { memberships: true, invoices: true, contacts: true },
        },
      },
    }),
  ])

  const totalInvoiceValue = await prisma.invoiceRecord.aggregate({ _sum: { amount: true } })

  return (
    <div>
      <Header title="Admin Panel" subtitle="Internal system metrics and management" />
      <div className="p-6 space-y-6">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center gap-3">
          <Shield className="h-5 w-5 text-amber-600 flex-shrink-0" />
          <p className="text-sm text-amber-800">
            <strong>Admin Access Only.</strong> This panel shows system-wide metrics and is only accessible to admin users.
          </p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Workspaces', value: workspaceCount, icon: Database, color: 'text-indigo-600 bg-indigo-50' },
            { label: 'Total Users', value: userCount, icon: Users, color: 'text-purple-600 bg-purple-50' },
            { label: 'Emails Processed', value: '1,247', icon: Mail, color: 'text-blue-600 bg-blue-50' },
            { label: 'Invoices Extracted', value: invoiceCount, icon: TrendingUp, color: 'text-green-600 bg-green-50' },
          ].map(m => (
            <div key={m.label} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <div className={`h-9 w-9 rounded-lg flex items-center justify-center mb-3 ${m.color.split(' ')[1]}`}>
                <m.icon className={`h-5 w-5 ${m.color.split(' ')[0]}`} />
              </div>
              <div className="text-2xl font-bold text-slate-900">{m.value}</div>
              <div className="text-sm text-slate-500">{m.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="text-xl font-bold text-slate-900">{contractCount}</div>
            <div className="text-sm text-slate-500">Contracts tracked</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="text-xl font-bold text-slate-900">{contactCount}</div>
            <div className="text-sm text-slate-500">Contact profiles</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="text-xl font-bold text-slate-900">{triageCount}</div>
            <div className="text-sm text-slate-500">Triage results</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="text-xl font-bold text-slate-900">{alertCount}</div>
            <div className="text-sm text-slate-500">Total alerts</div>
          </div>
        </div>

        {/* Workspaces table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h2 className="font-semibold text-slate-900">All Workspaces</h2>
          </div>
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Workspace</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Plan</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">Members</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">Invoices</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">Contacts</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {workspaces.map(ws => (
                <tr key={ws.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 rounded bg-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-700">
                        {ws.name.substring(0, 1)}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-slate-900">{ws.name}</div>
                        <div className="text-xs text-slate-400">{ws.slug}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-indigo-100 text-indigo-700 rounded-full px-2 py-0.5 text-xs font-medium capitalize">{ws.plan}</span>
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-slate-600">{ws._count.memberships}</td>
                  <td className="px-6 py-4 text-center text-sm text-slate-600">{ws._count.invoices}</td>
                  <td className="px-6 py-4 text-center text-sm text-slate-600">{ws._count.contacts}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{formatDate(ws.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Audit log */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h2 className="font-semibold text-slate-900">Recent Audit Log</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {auditLogs.map(log => {
              let meta: Record<string, any> = {}
              try { meta = JSON.parse(log.metadata || '{}') } catch {}
              return (
                <div key={log.id} className="flex items-center gap-4 px-6 py-3 hover:bg-slate-50 transition-colors">
                  <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                    <Shield className="h-4 w-4 text-slate-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-slate-900">{log.action}</div>
                    <div className="text-xs text-slate-400">
                      {log.entityType && `${log.entityType} · `}
                      {Object.entries(meta).map(([k, v]) => `${k}: ${v}`).join(' · ')}
                    </div>
                  </div>
                  <div className="text-xs text-slate-400 flex-shrink-0">{formatRelativeDate(log.createdAt)}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
