'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Mail,
  Inbox,
  FileText,
  RefreshCw,
  Users,
  Bell,
  Plug,
  Settings,
  CreditCard,
  UserCheck,
  Shield,
  ChevronDown,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Inbox', href: '/mail', icon: Inbox },
  { name: 'Inbox Intelligence', href: '/inbox', icon: Mail },
  { name: 'Invoices', href: '/invoices', icon: FileText },
  { name: 'Contracts', href: '/contracts', icon: RefreshCw },
  { name: 'Contacts', href: '/contacts', icon: Users },
  { name: 'Alerts', href: '/alerts', icon: Bell, badge: 4 },
  { name: 'Integrations', href: '/integrations', icon: Plug },
  { name: 'Team', href: '/team', icon: UserCheck },
  { name: 'Settings', href: '/settings', icon: Settings },
  { name: 'Billing', href: '/billing', icon: CreditCard },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 px-6 border-b border-slate-800">
        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
          <span className="text-white font-bold text-sm">MQ</span>
        </div>
        <div>
          <div className="text-white font-semibold text-sm leading-tight">MailQ</div>
          <div className="text-slate-400 text-xs">AI Email Intelligence</div>
        </div>
      </div>

      {/* Workspace selector */}
      <div className="px-4 py-3 border-b border-slate-800">
        <button className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 transition-colors">
          <div className="h-6 w-6 rounded bg-indigo-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">A</div>
          <span className="flex-1 text-left font-medium">Acme Corp</span>
          <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
        {navigation.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150',
                isActive
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
              )}
            >
              <item.icon className="h-4 w-4 flex-shrink-0" />
              <span className="flex-1">{item.name}</span>
              {item.badge && !isActive && (
                <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-xs font-bold text-white min-w-[18px] text-center">
                  {item.badge}
                </span>
              )}
            </Link>
          )
        })}

        <div className="pt-4 border-t border-slate-800 mt-4">
          <Link
            href="/admin"
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150',
              pathname === '/admin'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-500 hover:bg-slate-800 hover:text-slate-300'
            )}
          >
            <Shield className="h-4 w-4 flex-shrink-0" />
            <span>Admin Panel</span>
          </Link>
        </div>
      </nav>

      {/* User footer */}
      <div className="border-t border-slate-800 px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            SC
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-slate-200 truncate">Sarah Chen</div>
            <div className="text-xs text-slate-500 truncate">sarah.chen@acmecorp.com</div>
          </div>
          <Link href="/login" className="text-slate-500 hover:text-slate-300 transition-colors text-xs">
            Out
          </Link>
        </div>
      </div>
    </aside>
  )
}
