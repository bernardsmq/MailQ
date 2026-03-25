export const dynamic = 'force-dynamic'

import { Header } from '@/components/layout/header'
import { prisma } from '@/lib/prisma'
import { formatRelativeDate } from '@/lib/utils'
import { AlertCircle, AlertTriangle, CheckCircle, Mail, Zap } from 'lucide-react'

function FlagBadge({ flag }: { flag: string }) {
  const labels: Record<string, { label: string; color: string }> = {
    LEGAL_THREAT: { label: 'Legal Threat', color: 'bg-red-100 text-red-700 border border-red-200' },
    PAYMENT_ESCALATION: { label: 'Payment Escalation', color: 'bg-red-100 text-red-700 border border-red-200' },
    CHURN_RISK: { label: 'Churn Risk', color: 'bg-red-100 text-red-700 border border-red-200' },
    HIGH_VALUE_CUSTOMER: { label: 'High Value', color: 'bg-purple-100 text-purple-700' },
    REFUND_REQUEST: { label: 'Refund Request', color: 'bg-amber-100 text-amber-700' },
    ANGRY_CUSTOMER: { label: 'Angry Customer', color: 'bg-red-100 text-red-700 border border-red-200' },
    SLA_BREACH: { label: 'SLA Breach', color: 'bg-red-100 text-red-700' },
    COMPENSATION_DEMAND: { label: 'Compensation', color: 'bg-amber-100 text-amber-700' },
    LEGAL_RISK: { label: 'Legal Risk', color: 'bg-red-100 text-red-700' },
    CONTRACT_RENEWAL_URGENT: { label: 'Renewal Urgent', color: 'bg-amber-100 text-amber-700' },
    DEADLINE_APPROACHING: { label: 'Deadline', color: 'bg-amber-100 text-amber-700' },
    PARTNERSHIP_OFFER: { label: 'Partnership', color: 'bg-blue-100 text-blue-700' },
    CONTRACT_TERMS_NEEDED: { label: 'Contract Needed', color: 'bg-blue-100 text-blue-700' },
    INVOICE_DUE_SOON: { label: 'Invoice Due', color: 'bg-amber-100 text-amber-700' },
    HIGH_AMOUNT: { label: 'High Amount', color: 'bg-amber-100 text-amber-700' },
    INVOICE_OVERDUE: { label: 'Overdue', color: 'bg-amber-100 text-amber-700' },
    TIME_SENSITIVE: { label: 'Time Sensitive', color: 'bg-red-100 text-red-700' },
  }
  const config = labels[flag] || { label: flag, color: 'bg-slate-100 text-slate-600' }
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${config.color}`}>{config.label}</span>
}

function TriageCard({ result, priority }: { result: any; priority: string }) {
  let flags: string[] = []
  try { flags = JSON.parse(result.redFlags || '[]') } catch {}

  const borderColor = priority === 'red' ? 'border-l-red-500' : priority === 'yellow' ? 'border-l-amber-500' : 'border-l-emerald-500'
  const bgColor = priority === 'red' ? 'bg-red-50/30' : priority === 'yellow' ? 'bg-amber-50/30' : 'bg-green-50/30'

  return (
    <div className={`border border-slate-200 border-l-4 ${borderColor} ${bgColor} rounded-lg p-4 hover:shadow-sm transition-shadow`}>
      <div className="mb-2">
        <div className="text-sm font-medium text-slate-900 line-clamp-1">{result.thread.subject}</div>
        <div className="text-xs text-slate-500 mt-0.5">{formatRelativeDate(result.thread.lastMessageAt)}</div>
      </div>

      {flags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {flags.slice(0, 3).map((f: string) => <FlagBadge key={f} flag={f} />)}
        </div>
      )}

      {result.suggestedAction && (
        <div className="bg-white/70 rounded p-2 mb-2">
          <div className="text-xs font-medium text-slate-700 mb-0.5">Suggested Action</div>
          <p className="text-xs text-slate-600 line-clamp-2">{result.suggestedAction}</p>
        </div>
      )}

      {result.draftReply && (
        <details className="mt-2">
          <summary className="text-xs text-indigo-600 cursor-pointer hover:text-indigo-700 font-medium flex items-center gap-1">
            <Zap className="h-3 w-3" /> View AI Draft Reply
          </summary>
          <div className="mt-2 bg-white border border-slate-200 rounded p-3">
            <p className="text-xs text-slate-600 whitespace-pre-line">{result.draftReply}</p>
          </div>
        </details>
      )}

      <div className="flex items-center gap-2 mt-3 pt-2 border-t border-slate-200/60">
        <span className="text-xs text-slate-400">Conf: {Math.round(result.confidenceScore * 100)}%</span>
        <div className="flex-1" />
        <button className="text-xs bg-indigo-600 text-white rounded px-2.5 py-1 hover:bg-indigo-700 transition-colors">Action</button>
        <button className="text-xs bg-white border border-slate-200 text-slate-600 rounded px-2.5 py-1 hover:bg-slate-50 transition-colors">Dismiss</button>
      </div>
    </div>
  )
}

export default async function InboxPage() {
  const workspace = await prisma.workspace.findFirst({ where: { slug: 'acme-corp' } })
  if (!workspace) return <div className="p-6">Run npm run db:seed first</div>

  const triageResults = await prisma.triageResult.findMany({
    where: { workspaceId: workspace.id },
    include: { thread: true },
    orderBy: { createdAt: 'desc' },
  })

  const red = triageResults.filter(t => t.priority === 'red')
  const yellow = triageResults.filter(t => t.priority === 'yellow')
  const green = triageResults.filter(t => t.priority === 'green')

  return (
    <div>
      <Header title="MailQ" subtitle="AI triage of your email threads" />
      <div className="p-6 space-y-6">
        {/* Summary */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
            <AlertCircle className="h-6 w-6 text-red-500 mx-auto mb-1" />
            <div className="text-2xl font-bold text-red-600">{red.length}</div>
            <div className="text-xs text-red-600 font-medium">Urgent (Red)</div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
            <AlertTriangle className="h-6 w-6 text-amber-500 mx-auto mb-1" />
            <div className="text-2xl font-bold text-amber-600">{yellow.length}</div>
            <div className="text-xs text-amber-600 font-medium">Needs Reply (Yellow)</div>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
            <CheckCircle className="h-6 w-6 text-green-500 mx-auto mb-1" />
            <div className="text-2xl font-bold text-green-600">{green.length}</div>
            <div className="text-xs text-green-600 font-medium">FYI (Green)</div>
          </div>
        </div>

        {/* Three-column triage board */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Red */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="h-3 w-3 rounded-full bg-red-500" />
              <h2 className="font-semibold text-slate-900">Urgent — Red ({red.length})</h2>
            </div>
            <div className="space-y-3">
              {red.map(r => <TriageCard key={r.id} result={r} priority="red" />)}
              {red.length === 0 && (
                <div className="text-center py-8 text-sm text-slate-400 border border-dashed border-slate-200 rounded-lg">
                  No urgent items
                </div>
              )}
            </div>
          </div>

          {/* Yellow */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="h-3 w-3 rounded-full bg-amber-500" />
              <h2 className="font-semibold text-slate-900">Needs Reply — Yellow ({yellow.length})</h2>
            </div>
            <div className="space-y-3">
              {yellow.map(r => <TriageCard key={r.id} result={r} priority="yellow" />)}
              {yellow.length === 0 && (
                <div className="text-center py-8 text-sm text-slate-400 border border-dashed border-slate-200 rounded-lg">
                  No items needing reply
                </div>
              )}
            </div>
          </div>

          {/* Green */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="h-3 w-3 rounded-full bg-emerald-500" />
              <h2 className="font-semibold text-slate-900">FYI — Green ({green.length})</h2>
            </div>
            <div className="space-y-3">
              {green.map(r => <TriageCard key={r.id} result={r} priority="green" />)}
              {green.length === 0 && (
                <div className="text-center py-8 text-sm text-slate-400 border border-dashed border-slate-200 rounded-lg">
                  No FYI items
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
