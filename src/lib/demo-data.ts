import { prisma } from './prisma'

export async function getDemoWorkspace() {
  return prisma.workspace.findFirst({
    where: { slug: 'acme-corp' },
  })
}

export async function getDashboardData() {
  const workspace = await getDemoWorkspace()
  if (!workspace) return null

  const [invoices, contracts, contacts, triageResults, alerts] = await Promise.all([
    prisma.invoiceRecord.findMany({
      where: { workspaceId: workspace.id },
      orderBy: { dueDate: 'asc' },
    }),
    prisma.contractRecord.findMany({
      where: { workspaceId: workspace.id },
      orderBy: { renewalDate: 'asc' },
    }),
    prisma.contactProfile.findMany({
      where: { workspaceId: workspace.id },
      include: { memoryEntries: true },
      orderBy: { lastInteraction: 'desc' },
    }),
    prisma.triageResult.findMany({
      where: { workspaceId: workspace.id },
      include: { thread: true },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.alert.findMany({
      where: { workspaceId: workspace.id, dismissed: false },
      orderBy: { createdAt: 'desc' },
    }),
  ])

  return { workspace, invoices, contracts, contacts, triageResults, alerts }
}
