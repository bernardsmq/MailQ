export const dynamic = 'force-dynamic'

import { Header } from '@/components/layout/header'
import { prisma } from '@/lib/prisma'
import { CheckCircle, XCircle, ExternalLink, Mail, Calendar, FileSpreadsheet, BookOpen, Slack, CreditCard, BarChart3, GitBranch } from 'lucide-react'

const integrationMeta: Record<string, {
  name: string
  description: string
  icon: React.ElementType
  category: string
  comingSoon?: boolean
}> = {
  gmail: { name: 'Gmail', description: 'Connect your Gmail to automatically process emails, extract invoices, and analyze threads.', icon: Mail, category: 'Email' },
  google_calendar: { name: 'Google Calendar', description: 'Sync renewal deadlines and follow-up reminders directly to your calendar.', icon: Calendar, category: 'Productivity' },
  google_sheets: { name: 'Google Sheets', description: 'Export invoices, contracts, and contact data to Google Sheets automatically.', icon: FileSpreadsheet, category: 'Productivity' },
  notion: { name: 'Notion', description: 'Sync contact profiles and meeting notes to your Notion workspace.', icon: BookOpen, category: 'Productivity' },
  slack: { name: 'Slack', description: 'Get real-time alerts for urgent emails, overdue invoices, and renewal deadlines in Slack.', icon: Slack, category: 'Communication' },
  stripe: { name: 'Stripe', description: 'Connect Stripe to reconcile invoice payments and track revenue metrics.', icon: CreditCard, category: 'Billing' },
  outlook: { name: 'Outlook', description: 'Microsoft Outlook support for email processing and analysis.', icon: Mail, category: 'Email', comingSoon: true },
  hubspot: { name: 'HubSpot CRM', description: 'Sync contacts and interaction data with HubSpot CRM.', icon: BarChart3, category: 'CRM', comingSoon: true },
  pipedrive: { name: 'Pipedrive', description: 'Sync deals and contacts with Pipedrive pipeline.', icon: GitBranch, category: 'CRM', comingSoon: true },
}

export default async function IntegrationsPage() {
  const workspace = await prisma.workspace.findFirst({ where: { slug: 'acme-corp' } })
  if (!workspace) return <div className="p-6">Run npm run db:seed first</div>

  const integrations = await prisma.integration.findMany({
    where: { workspaceId: workspace.id },
  })

  const integrationMap = integrations.reduce((acc: Record<string, any>, int) => {
    acc[int.type] = int
    return acc
  }, {})

  const allIntegrations = [...Object.keys(integrationMeta)]
  const connected = integrations.filter(i => i.status === 'connected')

  return (
    <div>
      <Header title="Integrations" subtitle="Connect your tools to supercharge IIS" />
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <div className="text-2xl font-bold text-green-600">{connected.length}</div>
            <div className="text-sm text-green-700">Active Connections</div>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div className="text-2xl font-bold text-slate-600">{allIntegrations.length - connected.length}</div>
            <div className="text-sm text-slate-700">Available to Connect</div>
          </div>
        </div>

        {/* Integration cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {allIntegrations.map(key => {
            const meta = integrationMeta[key]
            const integration = integrationMap[key]
            const isConnected = integration?.status === 'connected'
            const Icon = meta.icon

            return (
              <div
                key={key}
                className={`bg-white rounded-xl border shadow-sm p-5 ${isConnected ? 'border-green-200' : 'border-slate-200'} ${meta.comingSoon ? 'opacity-60' : ''}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${isConnected ? 'bg-green-100' : 'bg-slate-100'}`}>
                      <Icon className={`h-5 w-5 ${isConnected ? 'text-green-600' : 'text-slate-500'}`} />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 text-sm">{meta.name}</div>
                      <div className="text-xs text-slate-400">{meta.category}</div>
                    </div>
                  </div>
                  {meta.comingSoon ? (
                    <span className="text-xs bg-slate-100 text-slate-500 rounded-full px-2 py-0.5">Soon</span>
                  ) : isConnected ? (
                    <div className="flex items-center gap-1 text-xs text-green-600 font-medium">
                      <CheckCircle className="h-3.5 w-3.5" />
                      Connected
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-xs text-slate-400">
                      <XCircle className="h-3.5 w-3.5" />
                      Not connected
                    </div>
                  )}
                </div>

                <p className="text-xs text-slate-500 mb-4 line-clamp-2">{meta.description}</p>

                {isConnected && integration?.config && (
                  <div className="bg-green-50 rounded-lg p-2 mb-3 text-xs text-green-700">
                    {Object.entries(JSON.parse(integration.config)).map(([k, v]) => (
                      <div key={k}><span className="font-medium capitalize">{k.replace(/([A-Z])/g, ' $1')}:</span> {String(v)}</div>
                    ))}
                  </div>
                )}

                <button
                  className={`w-full rounded-lg py-2 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 ${
                    meta.comingSoon ? 'bg-slate-100 text-slate-400 cursor-not-allowed' :
                    isConnected ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' :
                    'bg-indigo-600 text-white hover:bg-indigo-700'
                  }`}
                  disabled={meta.comingSoon}
                >
                  {meta.comingSoon ? 'Coming Soon' :
                   isConnected ? 'Manage Connection' :
                   <>Connect <ExternalLink className="h-3 w-3" /></>}
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
