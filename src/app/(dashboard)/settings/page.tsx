'use client'

import { useState } from 'react'
import { Header } from '@/components/layout/header'
import { User, Building, Bell, Shield, Key, Save } from 'lucide-react'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile')

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'workspace', label: 'Workspace', icon: Building },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'api', label: 'API Keys', icon: Key },
  ]

  return (
    <div>
      <Header title="Settings" />
      <div className="p-6">
        <div className="flex gap-6">
          {/* Sidebar */}
          <div className="w-48 flex-shrink-0">
            <nav className="space-y-1">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors text-left ${
                    activeTab === tab.id
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1 max-w-2xl">
            {activeTab === 'profile' && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-6">
                <h2 className="font-semibold text-slate-900 text-lg">Profile Settings</h2>
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xl font-bold">SC</div>
                  <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">Change avatar</button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">First Name</label>
                    <input defaultValue="Sarah" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-300 focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Last Name</label>
                    <input defaultValue="Chen" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-300 focus:outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                  <input defaultValue="sarah.chen@acmecorp.com" type="email" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-300 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Job Title</label>
                  <input defaultValue="CFO" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-300 focus:outline-none" />
                </div>
                <button className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors">
                  <Save className="h-4 w-4" /> Save Changes
                </button>
              </div>
            )}

            {activeTab === 'workspace' && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-4">
                <h2 className="font-semibold text-slate-900 text-lg">Workspace Settings</h2>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Workspace Name</label>
                  <input defaultValue="Acme Corp" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-300 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Workspace Slug</label>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 text-sm">app.iis.ai/</span>
                    <input defaultValue="acme-corp" className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-300 focus:outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Timezone</label>
                  <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm bg-white focus:border-indigo-300 focus:outline-none">
                    <option>America/New_York (EST)</option>
                    <option>America/Los_Angeles (PST)</option>
                    <option>Europe/London (GMT)</option>
                    <option>Asia/Tokyo (JST)</option>
                  </select>
                </div>
                <button className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors">
                  <Save className="h-4 w-4" /> Save Changes
                </button>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-4">
                <h2 className="font-semibold text-slate-900 text-lg">Notification Settings</h2>
                {[
                  { label: 'Invoice overdue alerts', desc: 'Notify when an invoice becomes overdue', defaultOn: true },
                  { label: 'Contract renewal reminders', desc: '30, 14, and 7 days before renewal', defaultOn: true },
                  { label: 'Red flag emails', desc: 'Immediate alert for legal threats or churn risk', defaultOn: true },
                  { label: 'Payment confirmations', desc: 'Confirmation when invoice marked as paid', defaultOn: false },
                  { label: 'Weekly digest', desc: 'Weekly summary of invoices, renewals, and contacts', defaultOn: true },
                ].map(setting => (
                  <div key={setting.label} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                    <div>
                      <div className="text-sm font-medium text-slate-900">{setting.label}</div>
                      <div className="text-xs text-slate-500">{setting.desc}</div>
                    </div>
                    <div className={`h-5 w-9 rounded-full cursor-pointer transition-colors relative ${setting.defaultOn ? 'bg-indigo-600' : 'bg-slate-200'}`}>
                      <div className={`h-4 w-4 rounded-full bg-white shadow absolute top-0.5 transition-transform ${setting.defaultOn ? 'translate-x-4' : 'translate-x-0.5'}`} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'security' && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-4">
                <h2 className="font-semibold text-slate-900 text-lg">Security</h2>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Current Password</label>
                  <input type="password" placeholder="••••••••" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-300 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">New Password</label>
                  <input type="password" placeholder="••••••••" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-300 focus:outline-none" />
                </div>
                <div className="border border-slate-200 rounded-lg p-4">
                  <div className="font-medium text-slate-900 text-sm mb-1">Two-Factor Authentication</div>
                  <p className="text-xs text-slate-500 mb-3">Add an extra layer of security to your account.</p>
                  <button className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-medium text-white hover:bg-indigo-700 transition-colors">Enable 2FA</button>
                </div>
              </div>
            )}

            {activeTab === 'api' && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-4">
                <h2 className="font-semibold text-slate-900 text-lg">API Keys</h2>
                <p className="text-sm text-slate-600">Use API keys to integrate MailQ with your custom workflows and tools.</p>
                <div className="border border-slate-200 rounded-lg p-4 font-mono text-sm bg-slate-50">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">iis_live_••••••••••••••••3f9a</span>
                    <button className="text-xs text-indigo-600 hover:text-indigo-700 font-sans font-medium">Reveal</button>
                  </div>
                  <div className="text-xs text-slate-400 mt-1 font-sans">Created March 1, 2024 · Last used 2 hours ago</div>
                </div>
                <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors">
                  Generate New API Key
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
