export const dynamic = 'force-dynamic'

import { Header } from '@/components/layout/header'
import { prisma } from '@/lib/prisma'
import { formatDate } from '@/lib/utils'
import { UserPlus } from 'lucide-react'

function RoleBadge({ role }: { role: string }) {
  const config: Record<string, string> = {
    owner: 'bg-purple-100 text-purple-700',
    admin: 'bg-indigo-100 text-indigo-700',
    member: 'bg-slate-100 text-slate-600',
    viewer: 'bg-gray-100 text-gray-500',
  }
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${config[role] || 'bg-slate-100 text-slate-600'}`}>
      {role}
    </span>
  )
}

export default async function TeamPage() {
  const workspace = await prisma.workspace.findFirst({
    where: { slug: 'acme-corp' },
    include: {
      memberships: {
        include: { user: true },
      },
    },
  })
  if (!workspace) return <div className="p-6">Run npm run db:seed first</div>

  return (
    <div>
      <Header title="Team Management" subtitle="Manage workspace members and permissions" />
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Workspace Members</h2>
            <p className="text-sm text-slate-500">{workspace.memberships.length} members in Acme Corp</p>
          </div>
          <button className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors">
            <UserPlus className="h-4 w-4" />
            Invite Member
          </button>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Member</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Joined</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {workspace.memberships.map(m => {
                const initials = m.user.name?.split(' ').map(n => n[0]).join('') || m.user.email.substring(0, 2).toUpperCase()
                return (
                  <tr key={m.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                          {initials}
                        </div>
                        <span className="text-sm font-medium text-slate-900">{m.user.name || 'Unknown'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">{m.user.email}</td>
                    <td className="px-6 py-4"><RoleBadge role={m.role} /></td>
                    <td className="px-6 py-4 text-sm text-slate-500">{formatDate(m.createdAt)}</td>
                    <td className="px-6 py-4 text-right">
                      {m.role !== 'owner' && (
                        <div className="flex items-center justify-end gap-2">
                          <button className="text-xs text-slate-500 hover:text-slate-700 rounded px-2 py-1 bg-slate-100 hover:bg-slate-200 transition-colors">
                            Change Role
                          </button>
                          <button className="text-xs text-red-500 hover:text-red-700 rounded px-2 py-1 hover:bg-red-50 transition-colors">
                            Remove
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Invite section */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h3 className="font-semibold text-slate-900 mb-4">Invite New Member</h3>
          <div className="flex gap-3">
            <input
              type="email"
              placeholder="colleague@company.com"
              className="flex-1 rounded-lg border border-slate-200 px-4 py-2.5 text-sm focus:border-indigo-300 focus:outline-none focus:ring-1 focus:ring-indigo-300"
            />
            <select className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm bg-white focus:border-indigo-300 focus:outline-none">
              <option value="member">Member</option>
              <option value="admin">Admin</option>
              <option value="viewer">Viewer</option>
            </select>
            <button className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 transition-colors">
              Send Invite
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
