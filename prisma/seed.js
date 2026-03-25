const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Clean existing data
  await prisma.auditLog.deleteMany()
  await prisma.notificationRule.deleteMany()
  await prisma.integration.deleteMany()
  await prisma.alert.deleteMany()
  await prisma.triageResult.deleteMany()
  await prisma.memoryEntry.deleteMany()
  await prisma.contactProfile.deleteMany()
  await prisma.companyProfile.deleteMany()
  await prisma.renewalAlert.deleteMany()
  await prisma.contractRecord.deleteMany()
  await prisma.invoiceRecord.deleteMany()
  await prisma.attachment.deleteMany()
  await prisma.emailMessage.deleteMany()
  await prisma.emailThread.deleteMany()
  await prisma.emailConnection.deleteMany()
  await prisma.membership.deleteMany()
  await prisma.workspace.deleteMany()
  await prisma.user.deleteMany()

  // Create users
  const sarah = await prisma.user.create({
    data: {
      email: 'sarah.chen@acmecorp.com',
      name: 'Sarah Chen',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
    },
  })

  const mike = await prisma.user.create({
    data: {
      email: 'mike.johnson@acmecorp.com',
      name: 'Mike Johnson',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike',
    },
  })

  const lisa = await prisma.user.create({
    data: {
      email: 'lisa.park@acmecorp.com',
      name: 'Lisa Park',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisa',
    },
  })

  // Demo user (logged in user)
  const demoUser = await prisma.user.create({
    data: {
      email: 'demo@inboxintelligence.ai',
      name: 'Demo User',
    },
  })

  // Create workspace
  const workspace = await prisma.workspace.create({
    data: {
      name: 'Acme Corp',
      slug: 'acme-corp',
      plan: 'pro',
    },
  })

  // Memberships
  await prisma.membership.createMany({
    data: [
      { userId: sarah.id, workspaceId: workspace.id, role: 'owner' },
      { userId: mike.id, workspaceId: workspace.id, role: 'admin' },
      { userId: lisa.id, workspaceId: workspace.id, role: 'member' },
      { userId: demoUser.id, workspaceId: workspace.id, role: 'admin' },
    ],
  })

  // Email connection
  const emailConn = await prisma.emailConnection.create({
    data: {
      workspaceId: workspace.id,
      provider: 'gmail',
      email: 'sarah.chen@acmecorp.com',
      status: 'active',
      lastSyncAt: new Date(),
    },
  })

  const now = new Date()
  const daysAgo = (n) => new Date(now.getTime() - n * 24 * 60 * 60 * 1000)
  const daysFromNow = (n) => new Date(now.getTime() + n * 24 * 60 * 60 * 1000)

  // Email threads
  const thread1 = await prisma.emailThread.create({
    data: {
      connectionId: emailConn.id,
      externalThreadId: 'thread_aws_001',
      subject: 'AWS Invoice #INV-2024-0892 - $3,421.50 due March 31',
      participants: JSON.stringify(['billing@aws.amazon.com', 'sarah.chen@acmecorp.com']),
      lastMessageAt: daysAgo(2),
      messageCount: 2,
      snippet: 'Your AWS invoice for March 2024 is now available. Total: $3,421.50',
    },
  })

  const thread2 = await prisma.emailThread.create({
    data: {
      connectionId: emailConn.id,
      externalThreadId: 'thread_sf_001',
      subject: 'Salesforce Contract Renewal - Action Required',
      participants: JSON.stringify(['contracts@salesforce.com', 'sarah.chen@acmecorp.com']),
      lastMessageAt: daysAgo(5),
      messageCount: 3,
      snippet: 'Your Salesforce Enterprise contract renews in 45 days. Please review the terms.',
    },
  })

  const thread3 = await prisma.emailThread.create({
    data: {
      connectionId: emailConn.id,
      externalThreadId: 'thread_legal_001',
      subject: 'URGENT: Payment dispute - Legal action pending',
      participants: JSON.stringify(['legal@vendorcorp.com', 'sarah.chen@acmecorp.com']),
      lastMessageAt: daysAgo(1),
      messageCount: 4,
      snippet: 'This is a formal notice regarding outstanding invoice #4521. Failure to respond within 48 hours will result in legal proceedings.',
    },
  })

  const thread4 = await prisma.emailThread.create({
    data: {
      connectionId: emailConn.id,
      externalThreadId: 'thread_stripe_001',
      subject: 'Stripe invoice - $2,840.00 for March',
      participants: JSON.stringify(['billing@stripe.com', 'sarah.chen@acmecorp.com']),
      lastMessageAt: daysAgo(3),
      messageCount: 1,
      snippet: 'Your Stripe processing fees for March 2024: $2,840.00',
    },
  })

  const thread5 = await prisma.emailThread.create({
    data: {
      connectionId: emailConn.id,
      externalThreadId: 'thread_hubspot_001',
      subject: 'HubSpot renewal in 12 days - URGENT',
      participants: JSON.stringify(['renewals@hubspot.com', 'sarah.chen@acmecorp.com']),
      lastMessageAt: daysAgo(1),
      messageCount: 2,
      snippet: 'Your HubSpot Marketing Hub subscription expires in 12 days. Renew now to avoid service interruption.',
    },
  })

  const thread6 = await prisma.emailThread.create({
    data: {
      connectionId: emailConn.id,
      externalThreadId: 'thread_figma_001',
      subject: 'Figma invoice January 2024',
      participants: JSON.stringify(['billing@figma.com', 'sarah.chen@acmecorp.com']),
      lastMessageAt: daysAgo(60),
      messageCount: 1,
      snippet: 'Your Figma Team invoice: $150.00',
    },
  })

  const thread7 = await prisma.emailThread.create({
    data: {
      connectionId: emailConn.id,
      externalThreadId: 'thread_churn_001',
      subject: 'Re: Cancellation request and refund',
      participants: JSON.stringify(['john.smith@bigtechcorp.com', 'sarah.chen@acmecorp.com']),
      lastMessageAt: daysAgo(0),
      messageCount: 6,
      snippet: "We've decided to move forward with canceling our subscription. I need to discuss the refund process.",
    },
  })

  const thread8 = await prisma.emailThread.create({
    data: {
      connectionId: emailConn.id,
      externalThreadId: 'thread_notion_001',
      subject: 'Notion Team - Invoice #NT-2024-0341',
      participants: JSON.stringify(['billing@notion.so', 'sarah.chen@acmecorp.com']),
      lastMessageAt: daysAgo(10),
      messageCount: 1,
      snippet: 'Notion Team subscription invoice: $480.00',
    },
  })

  const thread9 = await prisma.emailThread.create({
    data: {
      connectionId: emailConn.id,
      externalThreadId: 'thread_github_001',
      subject: 'GitHub Enterprise - Annual invoice $5,880',
      participants: JSON.stringify(['billing@github.com', 'sarah.chen@acmecorp.com']),
      lastMessageAt: daysAgo(45),
      messageCount: 1,
      snippet: 'GitHub Enterprise Cloud annual subscription: $5,880.00',
    },
  })

  const thread10 = await prisma.emailThread.create({
    data: {
      connectionId: emailConn.id,
      externalThreadId: 'thread_partner_001',
      subject: 'Partnership opportunity - exclusive deal',
      participants: JSON.stringify(['partnerships@techventures.io', 'sarah.chen@acmecorp.com']),
      lastMessageAt: daysAgo(2),
      messageCount: 3,
      snippet: "Following up on our conversation last week. We'd love to formalize the partnership terms.",
    },
  })

  const thread11 = await prisma.emailThread.create({
    data: {
      connectionId: emailConn.id,
      externalThreadId: 'thread_zoom_001',
      subject: 'Zoom invoice - $299.00',
      participants: JSON.stringify(['no-reply@zoom.us', 'sarah.chen@acmecorp.com']),
      lastMessageAt: daysAgo(15),
      messageCount: 1,
      snippet: 'Your Zoom Business subscription invoice: $299.00',
    },
  })

  const thread12 = await prisma.emailThread.create({
    data: {
      connectionId: emailConn.id,
      externalThreadId: 'thread_linear_001',
      subject: 'Linear invoice - March 2024',
      participants: JSON.stringify(['billing@linear.app', 'sarah.chen@acmecorp.com']),
      lastMessageAt: daysAgo(5),
      messageCount: 1,
      snippet: 'Linear project management subscription: $320.00',
    },
  })

  const thread13 = await prisma.emailThread.create({
    data: {
      connectionId: emailConn.id,
      externalThreadId: 'thread_slack_001',
      subject: 'Slack Pro - Renewal in 23 days',
      participants: JSON.stringify(['billing@slack.com', 'sarah.chen@acmecorp.com']),
      lastMessageAt: daysAgo(7),
      messageCount: 1,
      snippet: 'Your Slack Pro subscription renews on April 17. Total: $420/month',
    },
  })

  const thread14 = await prisma.emailThread.create({
    data: {
      connectionId: emailConn.id,
      externalThreadId: 'thread_angry_001',
      subject: 'Completely unacceptable service levels',
      participants: JSON.stringify(['cto@angrycustomer.com', 'sarah.chen@acmecorp.com']),
      lastMessageAt: daysAgo(0),
      messageCount: 2,
      snippet: 'Your SLA breach last week cost us $50,000 in lost revenue. I expect a full explanation and compensation plan within 24 hours.',
    },
  })

  const thread15 = await prisma.emailThread.create({
    data: {
      connectionId: emailConn.id,
      externalThreadId: 'thread_zendesk_001',
      subject: 'Zendesk Suite - Contract renewal 67 days',
      participants: JSON.stringify(['renewals@zendesk.com', 'sarah.chen@acmecorp.com']),
      lastMessageAt: daysAgo(14),
      messageCount: 2,
      snippet: 'Your Zendesk Suite Professional contract is up for renewal in 67 days.',
    },
  })

  // === INVOICES ===
  await prisma.invoiceRecord.createMany({
    data: [
      {
        workspaceId: workspace.id,
        threadId: thread1.id,
        vendor: 'Amazon Web Services',
        invoiceNumber: 'INV-2024-0892',
        amount: 3421.50,
        currency: 'USD',
        dueDate: daysFromNow(6),
        issueDate: daysAgo(24),
        status: 'due_soon',
        confidenceScore: 0.97,
        evidenceText: 'AWS invoice #INV-2024-0892 detected in email from billing@aws.amazon.com',
        notes: 'EC2, S3, RDS charges for March 2024',
      },
      {
        workspaceId: workspace.id,
        threadId: thread4.id,
        vendor: 'Stripe',
        invoiceNumber: 'STR-20240315',
        amount: 2840.00,
        currency: 'USD',
        dueDate: daysFromNow(14),
        issueDate: daysAgo(15),
        status: 'upcoming',
        confidenceScore: 0.95,
        evidenceText: 'Stripe processing fees invoice detected',
        notes: 'Payment processing fees for March 2024',
      },
      {
        workspaceId: workspace.id,
        threadId: thread6.id,
        vendor: 'Figma',
        invoiceNumber: 'FIG-2024-0134',
        amount: 150.00,
        currency: 'USD',
        dueDate: daysAgo(30),
        issueDate: daysAgo(60),
        status: 'paid',
        confidenceScore: 0.99,
        evidenceText: 'Figma Team monthly subscription',
        reviewedAt: daysAgo(28),
        notes: 'Paid via credit card',
      },
      {
        workspaceId: workspace.id,
        threadId: thread8.id,
        vendor: 'Notion',
        invoiceNumber: 'NT-2024-0341',
        amount: 480.00,
        currency: 'USD',
        dueDate: daysAgo(5),
        issueDate: daysAgo(35),
        status: 'overdue',
        confidenceScore: 0.94,
        evidenceText: 'Notion Team subscription invoice overdue',
        notes: 'OVERDUE - team plan for 40 members',
      },
      {
        workspaceId: workspace.id,
        threadId: thread9.id,
        vendor: 'GitHub',
        invoiceNumber: 'GH-ENT-2024-0022',
        amount: 5880.00,
        currency: 'USD',
        dueDate: daysAgo(15),
        issueDate: daysAgo(45),
        status: 'overdue',
        confidenceScore: 0.98,
        evidenceText: 'GitHub Enterprise annual invoice - 49 seats',
        notes: 'OVERDUE - annual enterprise license',
      },
      {
        workspaceId: workspace.id,
        threadId: thread11.id,
        vendor: 'Zoom',
        invoiceNumber: 'ZM-2024-0892',
        amount: 299.00,
        currency: 'USD',
        dueDate: daysAgo(45),
        issueDate: daysAgo(75),
        status: 'paid',
        confidenceScore: 0.93,
        reviewedAt: daysAgo(43),
        evidenceText: 'Zoom Business subscription',
      },
      {
        workspaceId: workspace.id,
        threadId: thread12.id,
        vendor: 'Linear',
        invoiceNumber: 'LIN-2024-0156',
        amount: 320.00,
        currency: 'USD',
        dueDate: daysFromNow(25),
        issueDate: daysAgo(5),
        status: 'upcoming',
        confidenceScore: 0.91,
        evidenceText: 'Linear project management subscription',
        notes: 'Business plan - 16 seats',
      },
      {
        workspaceId: workspace.id,
        vendor: 'Salesforce',
        invoiceNumber: 'SF-2024-Q1-001',
        amount: 18500.00,
        currency: 'USD',
        dueDate: daysFromNow(2),
        issueDate: daysAgo(28),
        status: 'due_soon',
        confidenceScore: 0.96,
        evidenceText: 'Salesforce Enterprise Edition Q1 invoice',
        notes: 'URGENT - due in 2 days! Enterprise + CPQ',
      },
    ],
  })

  // === CONTRACTS ===
  const sf_contract = await prisma.contractRecord.create({
    data: {
      workspaceId: workspace.id,
      threadId: thread2.id,
      vendor: 'Salesforce',
      service: 'Salesforce Enterprise CRM + CPQ',
      amount: 2400.00,
      currency: 'USD',
      billingCycle: 'monthly',
      renewalDate: daysFromNow(45),
      cancellationDeadline: daysFromNow(15),
      startDate: daysAgo(320),
      status: 'active',
      ownerName: 'Sarah Chen',
      confidenceScore: 0.94,
      evidenceText: 'Contract renewal detected in email from contracts@salesforce.com',
      notes: '50 seats, Enterprise Edition with CPQ add-on',
    },
  })

  const aws_contract = await prisma.contractRecord.create({
    data: {
      workspaceId: workspace.id,
      vendor: 'Amazon Web Services',
      service: 'AWS Business Support + Reserved Instances',
      amount: 3200.00,
      currency: 'USD',
      billingCycle: 'monthly',
      renewalDate: daysFromNow(180),
      cancellationDeadline: daysFromNow(150),
      startDate: daysAgo(185),
      status: 'active',
      ownerName: 'Mike Johnson',
      confidenceScore: 0.91,
      notes: 'Business support plan + EC2 reserved instances',
    },
  })

  const hubspot_contract = await prisma.contractRecord.create({
    data: {
      workspaceId: workspace.id,
      threadId: thread5.id,
      vendor: 'HubSpot',
      service: 'HubSpot Marketing Hub Professional',
      amount: 1800.00,
      currency: 'USD',
      billingCycle: 'monthly',
      renewalDate: daysFromNow(12),
      cancellationDeadline: daysFromNow(5),
      startDate: daysAgo(353),
      status: 'active',
      ownerName: 'Lisa Park',
      confidenceScore: 0.97,
      evidenceText: 'URGENT renewal detected - expires in 12 days',
      notes: 'URGENT - Marketing Hub + Sales Hub, 25 seats. Cancel by April 1 to avoid auto-renewal.',
    },
  })

  const zendesk_contract = await prisma.contractRecord.create({
    data: {
      workspaceId: workspace.id,
      threadId: thread15.id,
      vendor: 'Zendesk',
      service: 'Zendesk Suite Professional',
      amount: 890.00,
      currency: 'USD',
      billingCycle: 'monthly',
      renewalDate: daysFromNow(67),
      cancellationDeadline: daysFromNow(37),
      startDate: daysAgo(298),
      status: 'active',
      ownerName: 'Mike Johnson',
      confidenceScore: 0.89,
      notes: 'Customer support platform, 10 agent seats',
    },
  })

  const slack_contract = await prisma.contractRecord.create({
    data: {
      workspaceId: workspace.id,
      threadId: thread13.id,
      vendor: 'Slack',
      service: 'Slack Pro',
      amount: 420.00,
      currency: 'USD',
      billingCycle: 'monthly',
      renewalDate: daysFromNow(23),
      cancellationDeadline: daysFromNow(16),
      startDate: daysAgo(342),
      status: 'active',
      ownerName: 'Sarah Chen',
      confidenceScore: 0.96,
      notes: '35 active members on Slack Pro',
    },
  })

  const figma_contract = await prisma.contractRecord.create({
    data: {
      workspaceId: workspace.id,
      vendor: 'Figma',
      service: 'Figma Team',
      amount: 150.00,
      currency: 'USD',
      billingCycle: 'monthly',
      renewalDate: daysFromNow(89),
      cancellationDeadline: daysFromNow(82),
      startDate: daysAgo(276),
      status: 'active',
      ownerName: 'Lisa Park',
      confidenceScore: 0.93,
      notes: '5 full seats, unlimited viewers',
    },
  })

  // Renewal alerts
  await prisma.renewalAlert.createMany({
    data: [
      { contractId: hubspot_contract.id, alertDate: daysAgo(18), sent: true, sentAt: daysAgo(18) },
      { contractId: hubspot_contract.id, alertDate: daysFromNow(5), sent: false },
      { contractId: sf_contract.id, alertDate: daysFromNow(15), sent: false },
      { contractId: slack_contract.id, alertDate: daysFromNow(7), sent: false },
    ],
  })

  // === CONTACTS ===
  const c1 = await prisma.contactProfile.create({
    data: {
      workspaceId: workspace.id,
      email: 'john.smith@bigtechcorp.com',
      name: 'John Smith',
      company: 'BigTech Corp',
      title: 'VP of Engineering',
      sentiment: 'negative',
      importance: 'vip',
      riskLevel: 'high',
      lastInteraction: daysAgo(0),
      interactionCount: 24,
      openLoops: JSON.stringify(['Awaiting refund decision', 'SLA breach compensation', 'Cancellation request pending']),
      commitments: JSON.stringify(['Promised post-mortem report by March 28', 'Offered 20% credit for downtime']),
      toneGuide: 'professional,empathetic,solution-focused',
      summary: 'Long-time enterprise customer (3 years, $180K ARR). Recently frustrated due to SLA breach causing $50K in losses. Actively considering cancellation. Requires immediate escalation and executive attention.',
      tags: JSON.stringify(['enterprise', 'at-risk', 'escalation', 'vip']),
    },
  })

  await prisma.memoryEntry.createMany({
    data: [
      { contactId: c1.id, type: 'risk', content: 'Threatened to cancel subscription after March 20 SLA breach. Loss potential: $180K ARR.' },
      { contactId: c1.id, type: 'commitment', content: 'Sarah promised post-mortem report by March 28' },
      { contactId: c1.id, type: 'commitment', content: 'Offered 20% service credit (~$3,600) for March downtime' },
      { contactId: c1.id, type: 'preference', content: 'Prefers direct communication, no fluff. Responds best to data-backed explanations.' },
    ],
  })

  const c2 = await prisma.contactProfile.create({
    data: {
      workspaceId: workspace.id,
      email: 'emily.rodriguez@techstartup.io',
      name: 'Emily Rodriguez',
      company: 'TechStartup.io',
      title: 'CEO & Co-founder',
      sentiment: 'positive',
      importance: 'vip',
      riskLevel: 'low',
      lastInteraction: daysAgo(3),
      interactionCount: 41,
      openLoops: JSON.stringify(['Waiting for enterprise proposal', 'Follow up on custom integration quote']),
      commitments: JSON.stringify(['Will upgrade to Enterprise by Q2', 'Intro to 3 potential customers']),
      toneGuide: 'friendly,startup-casual,enthusiastic',
      summary: 'Highly engaged founder, champion for the product. Upgrading from Pro to Enterprise. Has already referred 2 paying customers. Potential for advisory board.',
      tags: JSON.stringify(['champion', 'referral-source', 'expansion', 'vip']),
    },
  })

  await prisma.memoryEntry.createMany({
    data: [
      { contactId: c2.id, type: 'commitment', content: 'Plans to upgrade to Enterprise plan in Q2 2024 (est. $24K ARR increase)' },
      { contactId: c2.id, type: 'commitment', content: 'Offered to introduce 3 potential customers at upcoming conference' },
      { contactId: c2.id, type: 'preference', content: 'Loves seeing ROI data and time-saving metrics in communications' },
      { contactId: c2.id, type: 'insight', content: 'Uses our platform to manage investor relations communications' },
    ],
  })

  const c3 = await prisma.contactProfile.create({
    data: {
      workspaceId: workspace.id,
      email: 'david.park@enterprise.com',
      name: 'David Park',
      company: 'Enterprise Solutions Inc',
      title: 'CFO',
      sentiment: 'neutral',
      importance: 'high',
      riskLevel: 'medium',
      lastInteraction: daysAgo(12),
      interactionCount: 18,
      openLoops: JSON.stringify(['Awaiting Q1 ROI report', 'Budget approval for expanded license pending']),
      commitments: JSON.stringify(['Will review renewal terms in April', 'Requested pricing for 100-seat expansion']),
      toneGuide: 'formal,data-driven,concise',
      summary: 'Budget holder for $96K annual contract. Currently reviewing ROI of the platform before renewal decision. Needs concrete financial justification. Decision expected in April.',
      tags: JSON.stringify(['decision-maker', 'renewal-risk', 'expansion-potential']),
    },
  })

  const c4 = await prisma.contactProfile.create({
    data: {
      workspaceId: workspace.id,
      email: 'alex.kim@marketing-agency.co',
      name: 'Alex Kim',
      company: 'Nexus Marketing Agency',
      title: 'Director of Operations',
      sentiment: 'positive',
      importance: 'normal',
      riskLevel: 'low',
      lastInteraction: daysAgo(7),
      interactionCount: 31,
      openLoops: JSON.stringify(['Onboarding 2 new team members']),
      commitments: JSON.stringify(['Case study collaboration agreed']),
      toneGuide: 'friendly,creative,collaborative',
      summary: 'Enthusiastic power user who actively evangelizes the product. Agreed to participate in case study. Team growing - may need additional seats.',
      tags: JSON.stringify(['power-user', 'case-study', 'growing-team']),
    },
  })

  const c5 = await prisma.contactProfile.create({
    data: {
      workspaceId: workspace.id,
      email: 'jennifer.wu@investco.com',
      name: 'Jennifer Wu',
      company: 'InvestCo Capital',
      title: 'Investment Director',
      sentiment: 'positive',
      importance: 'vip',
      riskLevel: 'low',
      lastInteraction: daysAgo(5),
      interactionCount: 12,
      openLoops: JSON.stringify(['Term sheet review in progress', 'Due diligence docs requested']),
      commitments: JSON.stringify(['Decision on Series A by April 15']),
      toneGuide: 'professional,concise,polished',
      summary: 'Leading Series A investment consideration ($5M). Very positive on the product vision. Due diligence in progress. Key relationship to nurture.',
      tags: JSON.stringify(['investor', 'series-a', 'high-priority']),
    },
  })

  const c6 = await prisma.contactProfile.create({
    data: {
      workspaceId: workspace.id,
      email: 'michael.brown@consultingfirm.com',
      name: 'Michael Brown',
      company: 'Meridian Consulting',
      title: 'Senior Partner',
      sentiment: 'neutral',
      importance: 'high',
      riskLevel: 'low',
      lastInteraction: daysAgo(20),
      interactionCount: 9,
      openLoops: JSON.stringify(['Awaiting proposal for enterprise implementation']),
      commitments: JSON.stringify(['Will recommend to 5 client companies if pilot succeeds']),
      toneGuide: 'formal,strategic,executive-level',
      summary: 'Consulting partner running pilot program for potential recommendation to 5+ enterprise clients. Currently evaluating ROI and implementation complexity.',
      tags: JSON.stringify(['partner', 'pilot', 'multiplier']),
    },
  })

  const c7 = await prisma.contactProfile.create({
    data: {
      workspaceId: workspace.id,
      email: 'rachel.green@startup-hub.io',
      name: 'Rachel Green',
      company: 'StartupHub',
      title: 'Head of Growth',
      sentiment: 'positive',
      importance: 'normal',
      riskLevel: 'low',
      lastInteraction: daysAgo(4),
      interactionCount: 22,
      openLoops: JSON.stringify(['Webinar co-hosting proposal pending']),
      commitments: JSON.stringify(['Joint webinar on email intelligence scheduled for April']),
      toneGuide: 'energetic,growth-focused,collaborative',
      summary: 'Growth-focused contact interested in co-marketing. Agreed to joint webinar in April. Strong social following that could drive referrals.',
      tags: JSON.stringify(['partnership', 'co-marketing', 'webinar']),
    },
  })

  const c8 = await prisma.contactProfile.create({
    data: {
      workspaceId: workspace.id,
      email: 'partnerships@techventures.io',
      name: 'Tom Anderson',
      company: 'TechVentures IO',
      title: 'Head of Partnerships',
      sentiment: 'positive',
      importance: 'high',
      riskLevel: 'low',
      lastInteraction: daysAgo(2),
      interactionCount: 8,
      openLoops: JSON.stringify(['Partnership terms under review', 'Revenue share model being drafted']),
      commitments: JSON.stringify(['Exclusive partnership in fintech vertical', 'Revenue share deal by April 1']),
      toneGuide: 'business-savvy,deal-oriented,professional',
      summary: 'Exploring exclusive partnership in fintech vertical. Could bring significant distribution via their 2,000+ client base. Partnership deal expected by April.',
      tags: JSON.stringify(['partnership', 'fintech', 'distribution']),
    },
  })

  // Companies
  await prisma.companyProfile.createMany({
    data: [
      {
        workspaceId: workspace.id,
        name: 'BigTech Corp',
        domain: 'bigtechcorp.com',
        industry: 'Technology',
        sentiment: 'negative',
        importance: 'vip',
        riskLevel: 'high',
        totalSpend: 180000,
        lastInteraction: daysAgo(0),
        summary: 'Enterprise client at risk of churning. SLA breach led to $50K losses on their end.',
      },
      {
        workspaceId: workspace.id,
        name: 'TechStartup.io',
        domain: 'techstartup.io',
        industry: 'SaaS',
        sentiment: 'positive',
        importance: 'vip',
        riskLevel: 'low',
        totalSpend: 36000,
        lastInteraction: daysAgo(3),
        summary: 'Fast-growing startup, strong champion. Upgrading to Enterprise.',
      },
      {
        workspaceId: workspace.id,
        name: 'Enterprise Solutions Inc',
        domain: 'enterprise.com',
        industry: 'Professional Services',
        sentiment: 'neutral',
        importance: 'high',
        riskLevel: 'medium',
        totalSpend: 96000,
        lastInteraction: daysAgo(12),
        summary: 'Large contract up for renewal. CFO reviewing ROI.',
      },
    ],
  })

  // === TRIAGE RESULTS ===
  await prisma.triageResult.createMany({
    data: [
      {
        workspaceId: workspace.id,
        threadId: thread3.id,
        priority: 'red',
        redFlags: JSON.stringify(['LEGAL_THREAT', 'PAYMENT_ESCALATION', 'TIME_SENSITIVE']),
        suggestedAction: 'Escalate to legal team immediately. Respond within 24 hours to avoid legal proceedings.',
        draftReply: "Dear [Vendor Legal Team],\n\nThank you for bringing this to our attention. We take payment obligations very seriously and want to resolve this promptly.\n\nWe are reviewing invoice #4521 immediately and will have a response to you within 24 hours with our payment timeline.\n\nCould you please confirm the invoice details and preferred payment method so we can expedite resolution?\n\nBest regards,\nSarah Chen\nCFO, Acme Corp",
        followUpDate: daysFromNow(1),
        status: 'pending',
        confidenceScore: 0.95,
      },
      {
        workspaceId: workspace.id,
        threadId: thread7.id,
        priority: 'red',
        redFlags: JSON.stringify(['CHURN_RISK', 'REFUND_REQUEST', 'HIGH_VALUE_CUSTOMER']),
        suggestedAction: 'Escalate to customer success and executive team. Offer retention package. Schedule call within today.',
        draftReply: "Hi John,\n\nThank you for reaching out. I completely understand your frustration, and I want to personally apologize for the experience that led to this decision.\n\nI'd love the opportunity to speak with you directly to understand your concerns and explore how we can make this right. Would you be available for a 30-minute call this week?\n\nIn the meantime, I'd like to offer a 3-month service credit as a gesture of goodwill while we work through this together.\n\nBest,\nSarah Chen\nCEO, Inbox Intelligence",
        followUpDate: daysFromNow(0),
        status: 'pending',
        confidenceScore: 0.92,
      },
      {
        workspaceId: workspace.id,
        threadId: thread14.id,
        priority: 'red',
        redFlags: JSON.stringify(['ANGRY_CUSTOMER', 'SLA_BREACH', 'COMPENSATION_DEMAND', 'LEGAL_RISK']),
        suggestedAction: 'Immediate CEO/executive response required. Acknowledge SLA breach. Prepare compensation plan.',
        draftReply: "Dear [Contact Name],\n\nI want to personally reach out regarding your recent experience. The service disruption you experienced last week was completely unacceptable, and I take full responsibility.\n\nWe have completed a root cause analysis and have implemented changes to prevent recurrence. I would like to schedule an executive briefing to walk you through exactly what happened and our remediation steps.\n\nRegarding the impact to your business, I want to make this right. Please expect a formal proposal from me within 24 hours.\n\nSincerely,\nSarah Chen",
        followUpDate: daysFromNow(0),
        status: 'pending',
        confidenceScore: 0.93,
      },
      {
        workspaceId: workspace.id,
        threadId: thread5.id,
        priority: 'yellow',
        redFlags: JSON.stringify(['CONTRACT_RENEWAL_URGENT', 'DEADLINE_APPROACHING']),
        suggestedAction: 'Review HubSpot contract terms. Decide renew/cancel. Must act within 5 days.',
        draftReply: "Hi HubSpot Team,\n\nThank you for the renewal reminder. We are reviewing the contract terms and will confirm our renewal decision by March 31.\n\nCould you please send over the updated pricing and any new features in the renewal package?\n\nBest,\nSarah Chen",
        followUpDate: daysFromNow(2),
        status: 'pending',
        confidenceScore: 0.88,
      },
      {
        workspaceId: workspace.id,
        threadId: thread10.id,
        priority: 'yellow',
        redFlags: JSON.stringify(['PARTNERSHIP_OFFER', 'CONTRACT_TERMS_NEEDED']),
        suggestedAction: 'Review partnership terms. Involve legal. Respond within 3 business days.',
        draftReply: "Hi Tom,\n\nGreat to follow up on our partnership discussion! I'm excited about the potential here.\n\nI'm looping in our legal team to review the partnership terms. We should have initial feedback to you by Thursday.\n\nLooking forward to moving this forward!\n\nBest,\nSarah",
        followUpDate: daysFromNow(3),
        status: 'pending',
        confidenceScore: 0.82,
      },
      {
        workspaceId: workspace.id,
        threadId: thread1.id,
        priority: 'yellow',
        redFlags: JSON.stringify(['INVOICE_DUE_SOON', 'HIGH_AMOUNT']),
        suggestedAction: 'Process AWS payment by March 31 due date. Check budget approval.',
        followUpDate: daysFromNow(5),
        status: 'pending',
        confidenceScore: 0.87,
      },
      {
        workspaceId: workspace.id,
        threadId: thread2.id,
        priority: 'green',
        redFlags: JSON.stringify([]),
        suggestedAction: 'Note Salesforce renewal in 45 days. Schedule review meeting with sales team.',
        followUpDate: daysFromNow(30),
        status: 'pending',
        confidenceScore: 0.85,
      },
      {
        workspaceId: workspace.id,
        threadId: thread4.id,
        priority: 'green',
        redFlags: JSON.stringify([]),
        suggestedAction: 'Standard invoice - add to payment queue for next payment run.',
        status: 'pending',
        confidenceScore: 0.91,
      },
      {
        workspaceId: workspace.id,
        threadId: thread8.id,
        priority: 'green',
        redFlags: JSON.stringify(['INVOICE_OVERDUE']),
        suggestedAction: 'Process overdue Notion invoice immediately.',
        status: 'pending',
        confidenceScore: 0.89,
      },
      {
        workspaceId: workspace.id,
        threadId: thread13.id,
        priority: 'green',
        redFlags: JSON.stringify([]),
        suggestedAction: 'Slack renewal in 23 days. Note for calendar.',
        status: 'actioned',
        confidenceScore: 0.84,
      },
    ],
  })

  // === ALERTS ===
  await prisma.alert.createMany({
    data: [
      {
        workspaceId: workspace.id,
        type: 'red_flag',
        title: 'Legal threat detected from VendorCorp',
        body: 'Legal action threatened in email from legal@vendorcorp.com. Invoice #4521 outstanding. Response required within 24 hours to avoid legal proceedings.',
        severity: 'critical',
        entityType: 'TriageResult',
        read: false,
        dismissed: false,
        createdAt: daysAgo(1),
      },
      {
        workspaceId: workspace.id,
        type: 'churn_risk',
        title: 'High-value customer cancellation request',
        body: 'John Smith (BigTech Corp, $180K ARR) has formally requested cancellation. Escalation to executive team required immediately.',
        severity: 'critical',
        entityType: 'ContactProfile',
        read: false,
        dismissed: false,
        createdAt: daysAgo(0),
      },
      {
        workspaceId: workspace.id,
        type: 'renewal_upcoming',
        title: 'HubSpot contract expires in 12 days',
        body: 'HubSpot Marketing Hub Pro ($1,800/mo) renewal deadline is April 1. Cancellation window closes in 5 days. Decide now.',
        severity: 'critical',
        entityType: 'ContractRecord',
        dueDate: daysFromNow(12),
        read: false,
        dismissed: false,
        createdAt: daysAgo(1),
      },
      {
        workspaceId: workspace.id,
        type: 'invoice_due',
        title: 'Salesforce invoice due in 2 days',
        body: 'Salesforce Enterprise Q1 invoice (#SF-2024-Q1-001) for $18,500 is due on March 27. Approve payment immediately.',
        severity: 'critical',
        entityType: 'InvoiceRecord',
        dueDate: daysFromNow(2),
        read: false,
        dismissed: false,
        createdAt: daysAgo(0),
      },
      {
        workspaceId: workspace.id,
        type: 'invoice_due',
        title: 'AWS invoice due in 6 days - $3,421.50',
        body: 'AWS invoice #INV-2024-0892 for $3,421.50 is due March 31. Please initiate payment approval.',
        severity: 'warning',
        entityType: 'InvoiceRecord',
        dueDate: daysFromNow(6),
        read: false,
        dismissed: false,
        createdAt: daysAgo(2),
      },
      {
        workspaceId: workspace.id,
        type: 'invoice_overdue',
        title: 'GitHub Enterprise invoice 15 days overdue',
        body: 'GitHub Enterprise annual invoice (#GH-ENT-2024-0022) for $5,880 is 15 days past due. Service suspension risk.',
        severity: 'warning',
        entityType: 'InvoiceRecord',
        read: true,
        dismissed: false,
        createdAt: daysAgo(15),
      },
      {
        workspaceId: workspace.id,
        type: 'renewal_upcoming',
        title: 'Slack Pro renewal in 23 days',
        body: 'Slack Pro ($420/mo) renews April 17. Review if you want to upgrade, downgrade, or make changes before renewal.',
        severity: 'info',
        entityType: 'ContractRecord',
        dueDate: daysFromNow(23),
        read: true,
        dismissed: false,
        createdAt: daysAgo(7),
      },
      {
        workspaceId: workspace.id,
        type: 'red_flag',
        title: 'SLA breach complaint - executive escalation needed',
        body: 'CTO of angrycustomer.com demanding $50K compensation for service disruption. Threatens public disclosure.',
        severity: 'critical',
        entityType: 'TriageResult',
        read: false,
        dismissed: false,
        createdAt: daysAgo(0),
      },
      {
        workspaceId: workspace.id,
        type: 'renewal_upcoming',
        title: 'Salesforce renewal in 45 days',
        body: 'Salesforce Enterprise CRM ($2,400/mo) renews in 45 days. Cancellation deadline is in 15 days. Begin renewal negotiations.',
        severity: 'info',
        entityType: 'ContractRecord',
        dueDate: daysFromNow(45),
        read: true,
        dismissed: false,
        createdAt: daysAgo(5),
      },
    ],
  })

  // === INTEGRATIONS ===
  await prisma.integration.createMany({
    data: [
      {
        workspaceId: workspace.id,
        type: 'gmail',
        status: 'connected',
        config: JSON.stringify({ email: 'sarah.chen@acmecorp.com', syncedEmails: 1247 }),
      },
      {
        workspaceId: workspace.id,
        type: 'stripe',
        status: 'connected',
        config: JSON.stringify({ mode: 'live', customerId: 'cus_demo123' }),
      },
      {
        workspaceId: workspace.id,
        type: 'google_calendar',
        status: 'disconnected',
        config: null,
      },
      {
        workspaceId: workspace.id,
        type: 'google_sheets',
        status: 'disconnected',
        config: null,
      },
      {
        workspaceId: workspace.id,
        type: 'notion',
        status: 'disconnected',
        config: null,
      },
      {
        workspaceId: workspace.id,
        type: 'slack',
        status: 'disconnected',
        config: null,
      },
    ],
  })

  // === AUDIT LOGS ===
  await prisma.auditLog.createMany({
    data: [
      {
        workspaceId: workspace.id,
        userId: sarah.id,
        action: 'INVOICE_PAID',
        entityType: 'InvoiceRecord',
        metadata: JSON.stringify({ vendor: 'Figma', amount: 150.00 }),
        createdAt: daysAgo(28),
      },
      {
        workspaceId: workspace.id,
        userId: sarah.id,
        action: 'INVOICE_PAID',
        entityType: 'InvoiceRecord',
        metadata: JSON.stringify({ vendor: 'Zoom', amount: 299.00 }),
        createdAt: daysAgo(43),
      },
      {
        workspaceId: workspace.id,
        userId: mike.id,
        action: 'CONTACT_UPDATED',
        entityType: 'ContactProfile',
        metadata: JSON.stringify({ email: 'john.smith@bigtechcorp.com', change: 'risk_level: medium -> high' }),
        createdAt: daysAgo(1),
      },
      {
        workspaceId: workspace.id,
        userId: sarah.id,
        action: 'INTEGRATION_CONNECTED',
        entityType: 'Integration',
        metadata: JSON.stringify({ type: 'gmail' }),
        createdAt: daysAgo(90),
      },
      {
        workspaceId: workspace.id,
        userId: lisa.id,
        action: 'TRIAGE_ACTIONED',
        entityType: 'TriageResult',
        metadata: JSON.stringify({ threadId: thread13.id, action: 'scheduled_review' }),
        createdAt: daysAgo(7),
      },
    ],
  })

  console.log('✅ Seed completed successfully!')
  console.log(`  - 1 workspace: Acme Corp`)
  console.log(`  - 4 users`)
  console.log(`  - 8 invoices`)
  console.log(`  - 6 contracts`)
  console.log(`  - 8 contacts`)
  console.log(`  - 10 triage results`)
  console.log(`  - 9 alerts`)
  console.log(`  - 6 integrations`)
}

main()
  .catch((e) => {
    console.error('Seed error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
