'use client'

import { useState } from 'react'
import {
  Inbox, Star, Send, FileText, Trash2, Archive, Reply, Forward,
  MoreVertical, Search, Pencil, X, ChevronDown, Sparkles, Loader2,
  RefreshCw, Tag, AlertCircle, CheckSquare, ArrowLeft, Paperclip,
  Bold, Italic, List, AtSign
} from 'lucide-react'

type Email = {
  id: string
  from: string
  fromEmail: string
  subject: string
  preview: string
  body: string
  time: string
  read: boolean
  starred: boolean
  labels: string[]
  folder: 'inbox' | 'sent' | 'drafts' | 'trash'
  hasAttachment?: boolean
}

const DEMO_EMAILS: Email[] = [
  {
    id: '1',
    from: 'Sarah Chen',
    fromEmail: 'sarah@techcorp.com',
    subject: 'Q4 Invoice - $18,500 due Friday',
    preview: 'Hi, please find attached our Q4 invoice for professional services. Payment is due by this Friday...',
    body: `Hi,\n\nPlease find attached our Q4 invoice (#INV-2024-089) for professional services rendered in October-December.\n\nInvoice details:\n• Amount: $18,500.00\n• Due date: Friday, December 20th\n• Payment method: Wire transfer or ACH\n\nPlease reach out if you have any questions about the itemized breakdown.\n\nBest regards,\nSarah Chen\nTechCorp Finance`,
    time: '9:41 AM',
    read: false,
    starred: true,
    labels: ['invoice', 'urgent'],
    folder: 'inbox',
    hasAttachment: true,
  },
  {
    id: '2',
    from: 'HubSpot Billing',
    fromEmail: 'billing@hubspot.com',
    subject: 'Your HubSpot subscription renews in 12 days',
    preview: 'Action required: Your HubSpot Marketing Hub Pro subscription ($1,800/mo) renews on January 3rd...',
    body: `Hi Acme Corp team,\n\nThis is a reminder that your HubSpot Marketing Hub Pro subscription is set to renew automatically on January 3rd, 2025.\n\nSubscription details:\n• Plan: Marketing Hub Pro\n• Amount: $1,800.00/month\n• Renewal date: January 3rd, 2025\n• Cancellation deadline: December 27th, 2024\n\nIf you'd like to make any changes to your plan before renewal, please do so before the cancellation deadline.\n\nThanks,\nHubSpot Billing Team`,
    time: '8:15 AM',
    read: false,
    starred: false,
    labels: ['renewal', 'subscription'],
    folder: 'inbox',
  },
  {
    id: '3',
    from: 'Marcus Thompson',
    fromEmail: 'marcus@client-co.com',
    subject: 'Re: Project delivery timeline - URGENT',
    preview: 'I need to be very direct here. This delay is completely unacceptable. Our board is meeting next week...',
    body: `I need to be very direct here.\n\nThis delay is completely unacceptable. Our board is meeting next week and I promised them delivery by December 15th. We are now 10 days past that date with no clear end in sight.\n\nIf we do not have the final deliverables by EOD Friday, we will be forced to escalate this to our legal team and explore options for breach of contract.\n\nI expect a response within 2 hours.\n\nMarcus Thompson\nVP Operations, Client Co.`,
    time: 'Yesterday',
    read: false,
    starred: false,
    labels: ['urgent', 'legal-risk'],
    folder: 'inbox',
  },
  {
    id: '4',
    from: 'AWS',
    fromEmail: 'no-reply@aws.amazon.com',
    subject: 'Your AWS bill for December 2024: $3,421.50',
    preview: 'Your December AWS bill is now available. Total charges: $3,421.50. Due January 3rd...',
    body: `Your AWS bill is ready.\n\nAccount: Acme Corp (acme-corp)\nBilling period: December 1-31, 2024\nTotal charges: $3,421.50\nDue date: January 3, 2025\n\nTop services:\n• EC2: $1,840.00\n• RDS: $720.00\n• S3: $480.00\n• CloudFront: $381.50\n\nView your full bill in the AWS Billing Console.`,
    time: 'Yesterday',
    read: true,
    starred: false,
    labels: ['invoice'],
    folder: 'inbox',
    hasAttachment: true,
  },
  {
    id: '5',
    from: 'Priya Mehta',
    fromEmail: 'priya@designstudio.io',
    subject: 'Brand refresh proposal + next steps',
    preview: 'Hi! Following up on our call last Tuesday. Attached is the full brand refresh proposal with three concept directions...',
    body: `Hi!\n\nFollowing up on our call last Tuesday — attached is the full brand refresh proposal with three concept directions for your review.\n\nNext steps:\n1. Review the three concepts (slide deck attached)\n2. Share feedback by Dec 28th\n3. We kick off the chosen direction Jan 6th\n\nI'm really excited about Direction B — I think it fits your positioning perfectly. Let me know what you think!\n\nBest,\nPriya`,
    time: 'Dec 22',
    read: true,
    starred: true,
    labels: [],
    folder: 'inbox',
    hasAttachment: true,
  },
  {
    id: '6',
    from: 'Notion',
    fromEmail: 'billing@makenotion.com',
    subject: 'Invoice #N-2024-0892 - Overdue',
    preview: 'This is a reminder that Invoice #N-2024-0892 for $420.00 is now 14 days overdue...',
    body: `This is a reminder that the following invoice is overdue:\n\nInvoice #N-2024-0892\nAmount: $420.00\nDue date: December 8, 2024\nDays overdue: 14\n\nPlease submit payment at your earliest convenience to avoid service interruption.\n\nNotion Billing`,
    time: 'Dec 21',
    read: true,
    starred: false,
    labels: ['invoice', 'overdue'],
    folder: 'inbox',
  },
  {
    id: '7',
    from: 'LinkedIn',
    fromEmail: 'jobs-noreply@linkedin.com',
    subject: '5 new connections this week',
    preview: 'You have 5 new connection requests waiting. See who wants to connect...',
    body: `You have 5 new connection requests this week.\n\nSee who wants to connect with you on LinkedIn.\n\nLinkedIn Team`,
    time: 'Dec 20',
    read: true,
    starred: false,
    labels: [],
    folder: 'inbox',
  },
  {
    id: '8',
    from: 'James Okafor',
    fromEmail: 'james@venturecap.vc',
    subject: 'Follow-up: Series A discussion',
    preview: 'Great meeting last week. As discussed, we are preparing the term sheet and expect to have it ready by...',
    body: `Great meeting last week!\n\nAs discussed, we are preparing the term sheet and expect to have it ready by January 10th. We'll be targeting a $4M Series A at a $22M pre-money valuation, consistent with what we discussed.\n\nIn the meantime, could you send over:\n1. Updated cap table\n2. Last 6 months P&L\n3. Customer list (anonymized is fine)\n\nLooking forward to working together.\n\nJames Okafor\nPartner, VentureCap`,
    time: 'Dec 19',
    read: true,
    starred: true,
    labels: [],
    folder: 'inbox',
  },
]

const AI_ENHANCEMENTS: Record<string, string> = {
  default: `Thank you for reaching out. I hope this message finds you well.\n\n{body}\n\nPlease don't hesitate to reach out if you have any questions or require further clarification. I look forward to your response.\n\nBest regards,`,
}

function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

function getLabelColor(label: string) {
  const colors: Record<string, string> = {
    urgent: 'bg-red-100 text-red-700',
    invoice: 'bg-blue-100 text-blue-700',
    renewal: 'bg-purple-100 text-purple-700',
    subscription: 'bg-indigo-100 text-indigo-700',
    overdue: 'bg-red-100 text-red-700',
    'legal-risk': 'bg-red-200 text-red-800',
  }
  return colors[label] || 'bg-slate-100 text-slate-600'
}

type Folder = 'inbox' | 'sent' | 'drafts' | 'trash'

export function GmailInbox() {
  const [emails, setEmails] = useState<Email[]>(DEMO_EMAILS)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [activeFolder, setActiveFolder] = useState<Folder>('inbox')
  const [searchQuery, setSearchQuery] = useState('')
  const [composing, setComposing] = useState(false)
  const [composeMinimized, setComposeMinimized] = useState(false)
  const [replyOpen, setReplyOpen] = useState(false)

  // Compose fields
  const [composeTo, setComposeTo] = useState('')
  const [composeSubject, setComposeSubject] = useState('')
  const [composeBody, setComposeBody] = useState('')
  const [enhancing, setEnhancing] = useState(false)
  const [enhanced, setEnhanced] = useState(false)

  const selected = emails.find(e => e.id === selectedId) ?? null

  const filtered = emails.filter(e => {
    const matchFolder = e.folder === activeFolder
    const matchSearch = searchQuery === '' ||
      e.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.preview.toLowerCase().includes(searchQuery.toLowerCase())
    return matchFolder && matchSearch
  })

  const unreadCount = emails.filter(e => e.folder === 'inbox' && !e.read).length

  function openEmail(email: Email) {
    setSelectedId(email.id)
    setEmails(prev => prev.map(e => e.id === email.id ? { ...e, read: true } : e))
    setReplyOpen(false)
  }

  function toggleStar(id: string, ev: React.MouseEvent) {
    ev.stopPropagation()
    setEmails(prev => prev.map(e => e.id === id ? { ...e, starred: !e.starred } : e))
  }

  function archiveEmail(id: string) {
    setEmails(prev => prev.filter(e => e.id !== id))
    setSelectedId(null)
  }

  function trashEmail(id: string) {
    setEmails(prev => prev.map(e => e.id === id ? { ...e, folder: 'trash' } : e))
    setSelectedId(null)
  }

  async function enhanceWithAI() {
    if (!composeBody.trim()) return
    setEnhancing(true)
    setEnhanced(false)
    // Simulate AI call (500ms-1.5s delay)
    await new Promise(r => setTimeout(r, 1200))

    const original = composeBody.trim()
    // Mock AI enhancement
    const enhanced = enhanceText(original)
    setComposeBody(enhanced)
    setEnhancing(false)
    setEnhanced(true)
    setTimeout(() => setEnhanced(false), 3000)
  }

  function enhanceText(text: string): string {
    // Simulate AI enhancement based on content
    const lower = text.toLowerCase()
    if (lower.includes('sorry') || lower.includes('apologize')) {
      return `I sincerely apologize for any inconvenience caused. ${text}\n\nWe deeply value your partnership and are committed to resolving this matter promptly. Please let me know how we can make this right, and I will personally ensure it receives immediate attention.\n\nThank you for your patience and understanding.`
    }
    if (lower.includes('invoice') || lower.includes('payment')) {
      return `Thank you for your continued business.\n\n${text}\n\nPlease don't hesitate to reach out should you have any questions regarding the invoice or payment process. We're happy to accommodate alternative payment arrangements if needed.\n\nWe appreciate your prompt attention to this matter.`
    }
    if (lower.includes('follow up') || lower.includes('following up')) {
      return `I hope this message finds you well.\n\n${text}\n\nI understand you may be managing competing priorities, and I appreciate your time. Please let me know if you need any additional information or if there's a better time to connect.\n\nLooking forward to your response.`
    }
    // Default professional enhancement
    const sentences = text.split('. ').filter(Boolean)
    return `I hope this message finds you well.\n\n${sentences.join('. ')}${text.endsWith('.') ? '' : '.'}\n\nPlease don't hesitate to reach out if you have any questions or require further clarification. I look forward to hearing from you.\n\nBest regards,`
  }

  function sendEmail() {
    setComposing(false)
    setComposeTo('')
    setComposeSubject('')
    setComposeBody('')
  }

  const folders = [
    { id: 'inbox' as Folder, label: 'Inbox', icon: Inbox, count: unreadCount },
    { id: 'sent' as Folder, label: 'Sent', icon: Send, count: 0 },
    { id: 'drafts' as Folder, label: 'Drafts', icon: FileText, count: 0 },
    { id: 'trash' as Folder, label: 'Trash', icon: Trash2, count: 0 },
  ]

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden" style={{ height: '680px' }}>
      {/* Gmail-style top bar */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 bg-slate-50">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded bg-red-500 flex items-center justify-center">
            <Inbox className="h-3.5 w-3.5 text-white" />
          </div>
          <span className="font-semibold text-slate-800 text-sm">Inbox</span>
        </div>
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search mail"
              className="w-full pl-9 pr-4 py-2 bg-slate-200/60 hover:bg-slate-200 focus:bg-white focus:ring-2 focus:ring-indigo-300 rounded-2xl text-sm outline-none transition-all"
            />
          </div>
        </div>
        <button
          onClick={() => { setComposing(true); setComposeMinimized(false) }}
          className="ml-auto flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-500 shadow-sm transition-colors"
        >
          <Pencil className="h-4 w-4" />
          Compose
        </button>
      </div>

      <div className="flex h-full">
        {/* Sidebar */}
        <div className="w-44 flex-shrink-0 border-r border-slate-100 py-2">
          {folders.map(folder => (
            <button
              key={folder.id}
              onClick={() => { setActiveFolder(folder.id); setSelectedId(null) }}
              className={`w-full flex items-center gap-3 px-4 py-2 text-sm rounded-r-full transition-colors ${activeFolder === folder.id ? 'bg-indigo-100 text-indigo-800 font-semibold' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              <folder.icon className="h-4 w-4 flex-shrink-0" />
              <span className="flex-1 text-left">{folder.label}</span>
              {folder.count > 0 && (
                <span className="text-xs font-bold text-indigo-700">{folder.count}</span>
              )}
            </button>
          ))}

          <div className="mt-4 px-4">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Labels</p>
            {['Invoice', 'Renewal', 'Urgent', 'Overdue'].map(label => (
              <button key={label} className="w-full flex items-center gap-2 py-1 text-xs text-slate-500 hover:text-slate-800 transition-colors">
                <div className={`h-2 w-2 rounded-full ${label === 'Invoice' ? 'bg-blue-500' : label === 'Renewal' ? 'bg-purple-500' : label === 'Urgent' ? 'bg-red-500' : 'bg-orange-500'}`} />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Email list */}
        <div className={`flex-shrink-0 border-r border-slate-100 overflow-y-auto ${selected ? 'w-72' : 'flex-1'}`}>
          {/* Toolbar */}
          <div className="flex items-center gap-2 px-3 py-2 border-b border-slate-100 bg-white sticky top-0 z-10">
            <button className="p-1.5 hover:bg-slate-100 rounded text-slate-500 transition-colors">
              <CheckSquare className="h-4 w-4" />
            </button>
            <button className="p-1.5 hover:bg-slate-100 rounded text-slate-500 transition-colors">
              <RefreshCw className="h-4 w-4" />
            </button>
            <button className="p-1.5 hover:bg-slate-100 rounded text-slate-500 transition-colors">
              <MoreVertical className="h-4 w-4" />
            </button>
            <span className="ml-auto text-xs text-slate-400">{filtered.length} conversations</span>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 text-slate-400">
              <Inbox className="h-10 w-10 mb-2 opacity-30" />
              <p className="text-sm">No emails here</p>
            </div>
          ) : (
            filtered.map(email => (
              <div
                key={email.id}
                onClick={() => openEmail(email)}
                className={`flex items-start gap-3 px-3 py-3 cursor-pointer border-b border-slate-50 transition-colors ${selectedId === email.id ? 'bg-indigo-50' : 'hover:bg-slate-50'} ${!email.read ? 'bg-white' : 'bg-slate-50/30'}`}
              >
                {/* Avatar */}
                <div className="h-9 w-9 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: stringToColor(email.from) }}>
                  {getInitials(email.from)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1 mb-0.5">
                    <span className={`text-sm truncate flex-1 ${!email.read ? 'font-bold text-slate-900' : 'font-medium text-slate-600'}`}>
                      {email.from}
                    </span>
                    <span className="text-xs text-slate-400 flex-shrink-0">{email.time}</span>
                  </div>
                  <div className={`text-xs truncate mb-0.5 ${!email.read ? 'font-semibold text-slate-800' : 'text-slate-600'}`}>
                    {email.subject}
                  </div>
                  <div className="text-xs text-slate-400 truncate">{email.preview}</div>
                  {email.labels.length > 0 && (
                    <div className="flex gap-1 mt-1.5 flex-wrap">
                      {email.labels.slice(0, 2).map(l => (
                        <span key={l} className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${getLabelColor(l)}`}>{l}</span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  {email.hasAttachment && <Paperclip className="h-3 w-3 text-slate-400" />}
                  <button onClick={e => toggleStar(email.id, e)} className="p-0.5 hover:text-yellow-500 transition-colors">
                    <Star className={`h-3.5 w-3.5 ${email.starred ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300'}`} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Email reader */}
        {selected && (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Email header */}
            <div className="px-6 py-4 border-b border-slate-100 bg-white">
              <div className="flex items-center gap-2 mb-3">
                <button onClick={() => setSelectedId(null)} className="p-1.5 hover:bg-slate-100 rounded transition-colors text-slate-500">
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button onClick={() => archiveEmail(selected.id)} className="p-1.5 hover:bg-slate-100 rounded transition-colors text-slate-500" title="Archive">
                  <Archive className="h-4 w-4" />
                </button>
                <button onClick={() => trashEmail(selected.id)} className="p-1.5 hover:bg-slate-100 rounded transition-colors text-slate-500" title="Delete">
                  <Trash2 className="h-4 w-4" />
                </button>
                <div className="flex-1" />
                {selected.labels.includes('urgent') || selected.labels.includes('legal-risk') ? (
                  <div className="flex items-center gap-1 text-xs text-red-600 bg-red-50 px-2 py-1 rounded-full">
                    <AlertCircle className="h-3.5 w-3.5" />
                    AI flagged: {selected.labels.includes('legal-risk') ? 'Legal risk detected' : 'Urgent — needs reply'}
                  </div>
                ) : null}
              </div>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">{selected.subject}</h2>
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold text-white"
                  style={{ background: stringToColor(selected.from) }}>
                  {getInitials(selected.from)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-slate-900">{selected.from}</span>
                    <span className="text-xs text-slate-400">&lt;{selected.fromEmail}&gt;</span>
                    <span className="ml-auto text-xs text-slate-400">{selected.time}</span>
                  </div>
                  <div className="text-xs text-slate-500">to me</div>
                </div>
                <div className="flex gap-1">
                  <button onClick={e => toggleStar(selected.id, e)} className="p-1.5 hover:bg-slate-100 rounded">
                    <Star className={`h-4 w-4 ${selected.starred ? 'fill-yellow-400 text-yellow-400' : 'text-slate-400'}`} />
                  </button>
                  <button className="p-1.5 hover:bg-slate-100 rounded text-slate-400">
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Email body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <div className="max-w-2xl text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {selected.body}
              </div>
              {selected.hasAttachment && (
                <div className="mt-5 flex items-center gap-2 p-3 border border-slate-200 rounded-lg w-fit cursor-pointer hover:bg-slate-50 transition-colors">
                  <Paperclip className="h-4 w-4 text-slate-500" />
                  <span className="text-sm text-slate-600">attachment.pdf</span>
                  <span className="text-xs text-slate-400">142 KB</span>
                </div>
              )}
            </div>

            {/* Reply area */}
            <div className="border-t border-slate-100 px-6 py-3 bg-slate-50">
              {!replyOpen ? (
                <div className="flex gap-3">
                  <button
                    onClick={() => setReplyOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-full text-sm text-slate-700 hover:bg-white hover:shadow-sm transition-all"
                  >
                    <Reply className="h-4 w-4" />
                    Reply
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-full text-sm text-slate-700 hover:bg-white hover:shadow-sm transition-all">
                    <Forward className="h-4 w-4" />
                    Forward
                  </button>
                </div>
              ) : (
                <ReplyBox
                  to={selected.fromEmail}
                  onClose={() => setReplyOpen(false)}
                  onSend={() => setReplyOpen(false)}
                />
              )}
            </div>
          </div>
        )}

        {!selected && (
          <div className="flex-1 flex items-center justify-center text-slate-400">
            <div className="text-center">
              <Inbox className="h-12 w-12 mx-auto mb-3 opacity-20" />
              <p className="text-sm">Select an email to read</p>
            </div>
          </div>
        )}
      </div>

      {/* Compose window */}
      {composing && (
        <div className="fixed bottom-0 right-6 w-[520px] bg-white rounded-t-xl shadow-2xl border border-slate-200 z-50">
          <div className="flex items-center justify-between px-4 py-3 bg-slate-800 rounded-t-xl">
            <span className="text-sm font-medium text-white">New Message</span>
            <div className="flex items-center gap-2">
              <button onClick={() => setComposeMinimized(m => !m)} className="text-slate-300 hover:text-white transition-colors">
                <ChevronDown className={`h-4 w-4 transition-transform ${composeMinimized ? 'rotate-180' : ''}`} />
              </button>
              <button onClick={() => setComposing(false)} className="text-slate-300 hover:text-white transition-colors">
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {!composeMinimized && (
            <>
              <div className="border-b border-slate-100">
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-slate-100">
                  <span className="text-xs text-slate-500 w-8">To</span>
                  <input
                    value={composeTo}
                    onChange={e => setComposeTo(e.target.value)}
                    placeholder="Recipients"
                    className="flex-1 text-sm outline-none text-slate-800"
                  />
                </div>
                <div className="flex items-center gap-2 px-4 py-2.5">
                  <span className="text-xs text-slate-500 w-8">Sub</span>
                  <input
                    value={composeSubject}
                    onChange={e => setComposeSubject(e.target.value)}
                    placeholder="Subject"
                    className="flex-1 text-sm outline-none text-slate-800"
                  />
                </div>
              </div>

              <textarea
                value={composeBody}
                onChange={e => setComposeBody(e.target.value)}
                placeholder="Write your message..."
                rows={8}
                className="w-full px-4 py-3 text-sm text-slate-800 outline-none resize-none"
              />

              {/* Formatting bar + actions */}
              <div className="flex items-center gap-2 px-4 py-3 border-t border-slate-100">
                <button
                  onClick={sendEmail}
                  className="flex items-center gap-1.5 rounded-full bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-500 transition-colors"
                >
                  <Send className="h-3.5 w-3.5" />
                  Send
                </button>

                {/* AI Enhance button */}
                <button
                  onClick={enhanceWithAI}
                  disabled={enhancing || !composeBody.trim()}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all border ${
                    enhanced
                      ? 'bg-green-50 border-green-300 text-green-700'
                      : enhancing
                      ? 'bg-purple-50 border-purple-200 text-purple-600 cursor-wait'
                      : composeBody.trim()
                      ? 'bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200 text-indigo-700 hover:border-indigo-400 hover:shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {enhancing ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5" />
                  )}
                  {enhanced ? 'Enhanced!' : enhancing ? 'Enhancing...' : 'Enhance with AI'}
                </button>

                <div className="flex items-center gap-1 ml-auto text-slate-400">
                  <button className="p-1.5 hover:bg-slate-100 rounded transition-colors"><Bold className="h-3.5 w-3.5" /></button>
                  <button className="p-1.5 hover:bg-slate-100 rounded transition-colors"><Italic className="h-3.5 w-3.5" /></button>
                  <button className="p-1.5 hover:bg-slate-100 rounded transition-colors"><List className="h-3.5 w-3.5" /></button>
                  <button className="p-1.5 hover:bg-slate-100 rounded transition-colors"><Paperclip className="h-3.5 w-3.5" /></button>
                  <button className="p-1.5 hover:bg-slate-100 rounded transition-colors"><AtSign className="h-3.5 w-3.5" /></button>
                  <button onClick={() => setComposing(false)} className="p-1.5 hover:bg-slate-100 rounded transition-colors ml-1">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}

function ReplyBox({ to, onClose, onSend }: { to: string; onClose: () => void; onSend: () => void }) {
  const [body, setBody] = useState('')
  const [enhancing, setEnhancing] = useState(false)
  const [enhanced, setEnhanced] = useState(false)

  async function enhanceWithAI() {
    if (!body.trim()) return
    setEnhancing(true)
    await new Promise(r => setTimeout(r, 1100))
    const lower = body.toLowerCase()
    let result = body
    if (lower.includes('sorry') || lower.includes('apologize')) {
      result = `Thank you for bringing this to my attention.\n\n${body}\n\nI sincerely apologize for any inconvenience this has caused and will ensure this is resolved as a top priority. I'll follow up with a detailed update within 24 hours.\n\nKind regards,`
    } else if (lower.includes('follow') || lower.includes('update')) {
      result = `Thank you for your patience.\n\n${body}\n\nI'll make sure to keep you updated on any developments. Please feel free to reach out if you need anything in the meantime.\n\nBest regards,`
    } else {
      result = `Thank you for your email.\n\n${body}\n\nPlease don't hesitate to reach out if you need any additional information. I look forward to connecting further.\n\nBest regards,`
    }
    setBody(result)
    setEnhancing(false)
    setEnhanced(true)
    setTimeout(() => setEnhanced(false), 3000)
  }

  return (
    <div className="border border-slate-200 rounded-xl bg-white shadow-sm">
      <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between">
        <span className="text-xs text-slate-500">Reply to {to}</span>
        <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      <textarea
        value={body}
        onChange={e => setBody(e.target.value)}
        placeholder="Write your reply..."
        rows={4}
        className="w-full px-3 py-2 text-sm text-slate-800 outline-none resize-none"
      />
      <div className="flex items-center gap-2 px-3 py-2 border-t border-slate-100">
        <button
          onClick={onSend}
          className="flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-1.5 text-xs font-medium text-white hover:bg-indigo-500 transition-colors"
        >
          <Send className="h-3 w-3" />
          Send
        </button>
        <button
          onClick={enhanceWithAI}
          disabled={enhancing || !body.trim()}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all border ${
            enhanced ? 'bg-green-50 border-green-300 text-green-700'
            : enhancing ? 'bg-purple-50 border-purple-200 text-purple-600 cursor-wait'
            : body.trim() ? 'bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200 text-indigo-700 hover:border-indigo-400'
            : 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          {enhancing ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
          {enhanced ? 'Enhanced!' : enhancing ? 'Enhancing...' : 'Enhance with AI'}
        </button>
      </div>
    </div>
  )
}

function stringToColor(str: string): string {
  const colors = [
    '#4f46e5', '#7c3aed', '#db2777', '#dc2626', '#d97706',
    '#059669', '#0891b2', '#2563eb', '#9333ea', '#c2410c',
  ]
  let hash = 0
  for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash)
  return colors[Math.abs(hash) % colors.length]
}
