export const dynamic = 'force-dynamic'

import { Header } from '@/components/layout/header'
import { prisma } from '@/lib/prisma'
import { formatDate, formatRelativeDate, getInitials } from '@/lib/utils'
import { Users, AlertTriangle, TrendingUp, Star, ChevronRight } from 'lucide-react'

function SentimentBadge({ sentiment }: { sentiment: string | null }) {
  if (!sentiment) return null
  const config: Record<string, string> = {
    positive: 'bg-green-100 text-green-700',
    neutral: 'bg-slate-100 text-slate-600',
    negative: 'bg-red-100 text-red-700',
    mixed: 'bg-amber-100 text-amber-700',
  }
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium capitalize ${config[sentiment] || 'bg-slate-100 text-slate-600'}`}>
      {sentiment}
    </span>
  )
}

function ImportanceBadge({ importance }: { importance: string }) {
  const config: Record<string, { label: string; className: string }> = {
    vip: { label: 'VIP', className: 'bg-purple-100 text-purple-700 border border-purple-200' },
    high: { label: 'High', className: 'bg-indigo-100 text-indigo-700' },
    normal: { label: 'Normal', className: 'bg-slate-100 text-slate-600' },
    low: { label: 'Low', className: 'bg-slate-50 text-slate-400' },
  }
  const c = config[importance] || config.normal
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${c.className}`}>{c.label}</span>
}

function RiskBadge({ risk }: { risk: string }) {
  if (risk === 'low') return null
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${risk === 'high' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
      {risk === 'high' ? '⚠ High Risk' : '• Med Risk'}
    </span>
  )
}

export default async function ContactsPage() {
  const workspace = await prisma.workspace.findFirst({ where: { slug: 'acme-corp' } })
  if (!workspace) return <div className="p-6">Run npm run db:seed first</div>

  const contacts = await prisma.contactProfile.findMany({
    where: { workspaceId: workspace.id },
    include: { memoryEntries: true },
    orderBy: [{ importance: 'asc' }, { lastInteraction: 'desc' }],
  })

  const highRisk = contacts.filter(c => c.riskLevel === 'high')
  const vipContacts = contacts.filter(c => c.importance === 'vip')
  const withOpenLoops = contacts.filter(c => {
    try { return c.openLoops && JSON.parse(c.openLoops).length > 0 } catch { return false }
  })

  return (
    <div>
      <Header title="Contact Memory" subtitle="AI-built profiles for every important contact" />
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-purple-200 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Star className="h-4 w-4 text-purple-500" />
              <span className="text-sm font-medium text-slate-600">VIP Contacts</span>
            </div>
            <div className="text-2xl font-bold text-purple-600">{vipContacts.length}</div>
            <div className="text-xs text-slate-400">Top priority relationships</div>
          </div>
          <div className="bg-white rounded-xl border border-red-200 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-red-500" />
              <span className="text-sm font-medium text-slate-600">High Risk</span>
            </div>
            <div className="text-2xl font-bold text-red-600">{highRisk.length}</div>
            <div className="text-xs text-slate-400">Require immediate attention</div>
          </div>
          <div className="bg-white rounded-xl border border-amber-200 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-4 w-4 text-amber-500" />
              <span className="text-sm font-medium text-slate-600">Open Loops</span>
            </div>
            <div className="text-2xl font-bold text-amber-600">{withOpenLoops.length}</div>
            <div className="text-xs text-slate-400">Contacts with pending items</div>
          </div>
        </div>

        {/* Contact grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-2 gap-4">
          {contacts.map(contact => {
            let openLoops: string[] = []
            let commitments: string[] = []
            try { openLoops = JSON.parse(contact.openLoops || '[]') } catch {}
            try { commitments = JSON.parse(contact.commitments || '[]') } catch {}
            const initials = getInitials(contact.name)

            const avatarColors: Record<string, string> = {
              positive: 'from-green-500 to-emerald-600',
              negative: 'from-red-500 to-rose-600',
              neutral: 'from-slate-500 to-slate-600',
              mixed: 'from-amber-500 to-orange-600',
            }
            const avatarColor = avatarColors[contact.sentiment || 'neutral'] || 'from-indigo-500 to-purple-600'

            return (
              <div key={contact.id} className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow p-5">
                <div className="flex items-start gap-4">
                  <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${avatarColor} flex items-center justify-center flex-shrink-0`}>
                    <span className="text-white font-bold text-sm">{initials}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-slate-900 text-sm">{contact.name || contact.email}</h3>
                        <p className="text-xs text-slate-500">{contact.title}{contact.company ? ` · ${contact.company}` : ''}</p>
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        <ImportanceBadge importance={contact.importance} />
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      <SentimentBadge sentiment={contact.sentiment} />
                      <RiskBadge risk={contact.riskLevel} />
                      <span className="text-xs text-slate-400">{contact.interactionCount} interactions</span>
                    </div>

                    {contact.summary && (
                      <p className="text-xs text-slate-600 mt-2 line-clamp-2">{contact.summary}</p>
                    )}

                    {openLoops.length > 0 && (
                      <div className="mt-3">
                        <div className="text-xs font-medium text-amber-700 mb-1">Open Loops ({openLoops.length})</div>
                        <ul className="space-y-0.5">
                          {openLoops.slice(0, 2).map((loop, i) => (
                            <li key={i} className="text-xs text-slate-500 flex items-start gap-1">
                              <span className="text-amber-500 mt-0.5 flex-shrink-0">•</span>
                              <span>{loop}</span>
                            </li>
                          ))}
                          {openLoops.length > 2 && <li className="text-xs text-slate-400">+{openLoops.length - 2} more</li>}
                        </ul>
                      </div>
                    )}

                    {commitments.length > 0 && (
                      <div className="mt-2">
                        <div className="text-xs font-medium text-green-700 mb-1">Commitments</div>
                        <ul className="space-y-0.5">
                          {commitments.slice(0, 1).map((c, i) => (
                            <li key={i} className="text-xs text-slate-500 flex items-start gap-1">
                              <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                              <span>{c}</span>
                            </li>
                          ))}
                          {commitments.length > 1 && <li className="text-xs text-slate-400">+{commitments.length - 1} more</li>}
                        </ul>
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
                      <span className="text-xs text-slate-400">
                        Last: {contact.lastInteraction ? formatRelativeDate(contact.lastInteraction) : 'Unknown'}
                      </span>
                      <button className="text-xs text-indigo-600 hover:text-indigo-700 flex items-center gap-0.5 font-medium">
                        View profile <ChevronRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>

                {contact.memoryEntries.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <div className="text-xs font-medium text-slate-500 mb-2">Memory Entries ({contact.memoryEntries.length})</div>
                    <div className="space-y-1.5">
                      {contact.memoryEntries.slice(0, 2).map(entry => (
                        <div key={entry.id} className="flex items-start gap-2">
                          <span className={`mt-0.5 rounded px-1 py-0.5 text-xs font-medium flex-shrink-0 ${
                            entry.type === 'risk' ? 'bg-red-100 text-red-600' :
                            entry.type === 'commitment' ? 'bg-green-100 text-green-600' :
                            entry.type === 'preference' ? 'bg-blue-100 text-blue-600' :
                            'bg-slate-100 text-slate-600'
                          }`}>{entry.type}</span>
                          <span className="text-xs text-slate-500 line-clamp-1">{entry.content}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
