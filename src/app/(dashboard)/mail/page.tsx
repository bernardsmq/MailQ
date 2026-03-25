import { Header } from '@/components/layout/header'
import { GmailInbox } from '@/components/inbox/gmail-inbox'

export default function MailPage() {
  return (
    <div>
      <Header title="Inbox" subtitle="AI-enhanced email — compose and reply with one click" />
      <div className="p-6">
        <GmailInbox />
      </div>
    </div>
  )
}
