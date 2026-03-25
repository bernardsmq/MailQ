import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <Link href="/" className="text-indigo-400 hover:text-indigo-300 text-sm mb-4 inline-block">← Back to home</Link>
          <h1 className="text-4xl font-bold mb-4">Simple, transparent pricing</h1>
          <p className="text-slate-400">Start free. Scale as you grow. No hidden fees.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: 'Starter', price: 49, features: ['1 email account', 'Invoice extraction', 'Contract tracking', '5 team members'] },
            { name: 'Pro', price: 149, highlighted: true, features: ['5 email accounts', 'Everything in Starter', 'Contact intelligence', 'Smart triage', 'API access'] },
            { name: 'Enterprise', price: null, features: ['Unlimited accounts', 'Everything in Pro', 'Custom AI models', 'Dedicated support', 'SSO/SAML'] },
          ].map(plan => (
            <div key={plan.name} className={`rounded-2xl p-8 border ${plan.highlighted ? 'bg-indigo-600 border-indigo-500' : 'bg-slate-900 border-slate-800'}`}>
              <h2 className="text-xl font-bold mb-2">{plan.name}</h2>
              <div className="text-3xl font-bold mb-6">{plan.price ? `$${plan.price}/mo` : 'Custom'}</div>
              <ul className="space-y-3 mb-8">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 flex-shrink-0 text-green-400" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/signup" className={`block text-center rounded-lg py-2.5 text-sm font-semibold ${plan.highlighted ? 'bg-white text-indigo-600' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}>
                {plan.price ? 'Start free trial' : 'Contact sales'}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
