import { Header } from '@/components/layout/header'
import { CheckCircle, Zap, TrendingUp } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    price: 49,
    desc: 'Perfect for small teams',
    features: ['1 email account', 'Invoice extraction', 'Contract tracking', '5 team members', 'Email alerts'],
    current: false,
  },
  {
    name: 'Pro',
    price: 149,
    desc: 'For growing businesses',
    features: ['5 email accounts', 'Everything in Starter', 'Contact intelligence', 'Smart triage', 'API access', 'All integrations'],
    current: true,
  },
  {
    name: 'Enterprise',
    price: null,
    desc: 'For large organizations',
    features: ['Unlimited accounts', 'Everything in Pro', 'Custom AI models', 'Dedicated support', 'SSO/SAML', 'SLA guarantee'],
    current: false,
  },
]

export default function BillingPage() {
  return (
    <div>
      <Header title="Billing" subtitle="Manage your subscription and usage" />
      <div className="p-6 space-y-6">
        {/* Current plan */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm font-medium text-indigo-200 mb-1">Current Plan</div>
              <div className="text-3xl font-bold">Pro Plan</div>
              <div className="text-indigo-200 mt-1">$149/month · Renews April 25, 2024</div>
            </div>
            <div className="bg-white/20 rounded-xl px-3 py-1.5 text-sm font-medium">Active</div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="bg-white/10 rounded-lg p-3">
              <div className="text-lg font-bold">1,247</div>
              <div className="text-xs text-indigo-200">Emails processed</div>
            </div>
            <div className="bg-white/10 rounded-lg p-3">
              <div className="text-lg font-bold">8</div>
              <div className="text-xs text-indigo-200">Invoices extracted</div>
            </div>
            <div className="bg-white/10 rounded-lg p-3">
              <div className="text-lg font-bold">4</div>
              <div className="text-xs text-indigo-200">Team members</div>
            </div>
          </div>
        </div>

        {/* Plans */}
        <div>
          <h2 className="font-semibold text-slate-900 mb-4">Available Plans</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {plans.map(plan => (
              <div
                key={plan.name}
                className={`bg-white rounded-xl border shadow-sm p-5 ${plan.current ? 'border-indigo-300 ring-2 ring-indigo-100' : 'border-slate-200'}`}
              >
                {plan.current && (
                  <div className="flex items-center gap-1.5 text-xs text-indigo-600 font-semibold mb-3">
                    <Zap className="h-3.5 w-3.5" />
                    Current Plan
                  </div>
                )}
                <div className="mb-4">
                  <div className="font-bold text-slate-900 text-lg">{plan.name}</div>
                  <div className="mt-1">
                    {plan.price ? (
                      <span className="text-2xl font-bold text-slate-900">${plan.price}<span className="text-sm font-normal text-slate-400">/mo</span></span>
                    ) : (
                      <span className="text-2xl font-bold text-slate-900">Custom</span>
                    )}
                  </div>
                  <div className="text-sm text-slate-500 mt-0.5">{plan.desc}</div>
                </div>
                <ul className="space-y-2 mb-5">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-xs text-slate-600">
                      <CheckCircle className="h-3.5 w-3.5 text-green-500 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full rounded-lg py-2 text-sm font-semibold transition-colors ${
                    plan.current
                      ? 'bg-slate-100 text-slate-500 cursor-not-allowed'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700'
                  }`}
                  disabled={plan.current}
                >
                  {plan.current ? 'Current Plan' : plan.price ? 'Upgrade' : 'Contact Sales'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Billing history */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h2 className="font-semibold text-slate-900">Billing History</h2>
          </div>
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Description</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Invoice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { date: 'Mar 25, 2024', desc: 'Pro Plan - March 2024', amount: 149, status: 'paid' },
                { date: 'Feb 25, 2024', desc: 'Pro Plan - February 2024', amount: 149, status: 'paid' },
                { date: 'Jan 25, 2024', desc: 'Pro Plan - January 2024', amount: 149, status: 'paid' },
                { date: 'Dec 25, 2023', desc: 'Pro Plan - December 2023', amount: 149, status: 'paid' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-slate-600">{row.date}</td>
                  <td className="px-6 py-4 text-sm text-slate-900">{row.desc}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-slate-900 text-right">${row.amount.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className="bg-green-100 text-green-700 rounded-full px-2 py-0.5 text-xs font-medium capitalize">{row.status}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-xs text-indigo-600 hover:text-indigo-700 font-medium">Download</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
