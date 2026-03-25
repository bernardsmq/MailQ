import Link from 'next/link'
import { Mail, FileText, RefreshCw, Users, Bell, Shield, Zap, TrendingUp, CheckCircle, ArrowRight, Star, BarChart3, Brain } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-6 flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">MQ</span>
            </div>
            <span className="font-bold text-lg">MailQ</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <Link href="/login" className="hover:text-white transition-colors">Sign in</Link>
          </div>
          <Link href="/dashboard" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium hover:bg-indigo-500 transition-colors">
            View Demo →
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-300 mb-8">
            <Zap className="h-3.5 w-3.5" />
            AI-powered inbox intelligence
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Your inbox is a{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              goldmine
            </span>
            . Start mining it.
          </h1>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            MailQ automatically extracts invoices, tracks contracts, 
            maps contacts, and triages critical emails — so nothing slips through the cracks.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard" className="rounded-xl bg-indigo-600 px-8 py-4 text-base font-semibold hover:bg-indigo-500 transition-colors flex items-center justify-center gap-2">
              View Live Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/signup" className="rounded-xl border border-slate-700 px-8 py-4 text-base font-semibold hover:border-slate-500 transition-colors">
              Start Free Trial
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-500">No credit card required · 14-day free trial · Setup in 2 minutes</p>
        </div>

        {/* Hero stats */}
        <div className="mx-auto max-w-4xl mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '$2.4M', label: 'Invoices tracked' },
            { value: '847', label: 'Contracts monitored' },
            { value: '99.2%', label: 'Detection accuracy' },
            { value: '4.2hrs', label: 'Saved per week' },
          ].map(stat => (
            <div key={stat.label} className="text-center p-6 rounded-xl border border-slate-800 bg-slate-900">
              <div className="text-3xl font-bold text-indigo-400">{stat.value}</div>
              <div className="text-sm text-slate-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6 border-t border-slate-800">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Four modules. One unified platform.</h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Every feature works together to give you complete visibility into your business communications.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: FileText,
                color: 'from-blue-500 to-cyan-500',
                title: 'Invoice Intelligence',
                description: 'AI automatically extracts invoices from emails with vendor, amount, due date, and confidence score. Never miss a payment or get surprised by an overdue invoice.',
                features: ['Auto-extraction from email attachments', 'Due date tracking with alerts', 'Vendor spend analytics', 'One-click payment approval'],
              },
              {
                icon: RefreshCw,
                color: 'from-purple-500 to-pink-500',
                title: 'Contract & Renewal Tracker',
                description: 'Track every SaaS subscription and contract. Get warned before renewal deadlines pass and cancellation windows close.',
                features: ['Automatic contract detection', '30/60/90 day renewal alerts', 'Cancellation deadline tracking', 'MRR/ARR calculations'],
              },
              {
                icon: Users,
                color: 'from-orange-500 to-red-500',
                title: 'Contact Memory',
                description: 'Build persistent profiles on every contact. Track commitments, promises, sentiment, and open loops across all email threads.',
                features: ['Commitment & promise tracking', 'Sentiment analysis', 'VIP/churn risk classification', 'AI-generated relationship summaries'],
              },
              {
                icon: Brain,
                color: 'from-green-500 to-emerald-500',
                title: 'Smart Email Triage',
                description: 'AI classifies every email as Red/Yellow/Green and surfaces the ones that need immediate action. Legal threats, churn risks, and urgent items float to the top.',
                features: ['Red flag detection (legal threats, churn)', 'Priority queue (Red/Yellow/Green)', 'AI-drafted reply suggestions', 'Follow-up scheduling'],
              },
            ].map(feat => (
              <div key={feat.title} className="rounded-2xl border border-slate-800 bg-slate-900 p-8 hover:border-slate-700 transition-colors">
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feat.color} mb-6`}>
                  <feat.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feat.title}</h3>
                <p className="text-slate-400 mb-6">{feat.description}</p>
                <ul className="space-y-2">
                  {feat.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                      <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="py-20 px-6 border-t border-slate-800">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-3xl font-bold mb-12">Trusted by finance and ops teams</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "We caught a $18,500 invoice about to go overdue that completely slipped through our AP process. MailQ paid for itself in one day.",
                name: "Sarah K.",
                title: "CFO, TechStartup",
                stars: 5,
              },
              {
                quote: "The contract renewal tracker alone saves us hours every month. We used to have a spreadsheet — this is 10x better.",
                name: "Marcus T.",
                title: "VP Operations, SaaS Co",
                stars: 5,
              },
              {
                quote: "The triage feature catches legal threats and churn risks before they escalate. It's like having an executive assistant for email.",
                name: "Priya M.",
                title: "CEO, Consulting Firm",
                stars: 5,
              },
            ].map(t => (
              <div key={t.name} className="rounded-xl border border-slate-800 bg-slate-900 p-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-300 mb-4 italic">"{t.quote}"</p>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-slate-500 text-sm">{t.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6 border-t border-slate-800">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Simple, transparent pricing</h2>
            <p className="text-slate-400">Start free. Scale as you grow.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Starter',
                price: '$49',
                desc: 'Perfect for small teams',
                features: ['1 email account', 'Invoice extraction', 'Contract tracking', '5 team members', 'Email alerts'],
                cta: 'Start free trial',
                highlighted: false,
              },
              {
                name: 'Pro',
                price: '$149',
                desc: 'For growing businesses',
                features: ['5 email accounts', 'Everything in Starter', 'Contact intelligence', 'Smart triage', 'API access', 'Integrations'],
                cta: 'Start free trial',
                highlighted: true,
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                desc: 'For large organizations',
                features: ['Unlimited accounts', 'Everything in Pro', 'Custom AI models', 'Dedicated support', 'SSO/SAML', 'SLA guarantee'],
                cta: 'Contact sales',
                highlighted: false,
              },
            ].map(plan => (
              <div key={plan.name} className={`rounded-2xl p-8 ${plan.highlighted ? 'bg-indigo-600 border-indigo-500' : 'bg-slate-900 border-slate-800'} border`}>
                <div className="mb-6">
                  <div className="font-bold text-lg mb-1">{plan.name}</div>
                  <div className="text-3xl font-bold">{plan.price}<span className="text-sm font-normal text-slate-400">{plan.price !== 'Custom' ? '/mo' : ''}</span></div>
                  <div className={`text-sm mt-1 ${plan.highlighted ? 'text-indigo-200' : 'text-slate-400'}`}>{plan.desc}</div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <CheckCircle className={`h-4 w-4 flex-shrink-0 ${plan.highlighted ? 'text-indigo-200' : 'text-green-400'}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/signup" className={`block text-center rounded-lg py-2.5 text-sm font-semibold transition-colors ${plan.highlighted ? 'bg-white text-indigo-600 hover:bg-indigo-50' : 'bg-indigo-600 text-white hover:bg-indigo-500'}`}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-slate-800">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to transform your inbox?</h2>
          <p className="text-slate-400 text-lg mb-8">Join hundreds of teams that use MailQ to stay on top of every invoice, contract, and critical email.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard" className="rounded-xl bg-indigo-600 px-8 py-4 text-base font-semibold hover:bg-indigo-500 transition-colors">
              View Demo Dashboard
            </Link>
            <Link href="/signup" className="rounded-xl border border-slate-700 px-8 py-4 text-base font-semibold hover:border-slate-500 transition-colors">
              Start Free Trial
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 px-6">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-indigo-600 flex items-center justify-center">
              <span className="text-white font-bold text-xs">MQ</span>
            </div>
            <span className="text-sm text-slate-400">MailQ © 2024</span>
          </div>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-slate-300">Privacy</a>
            <a href="#" className="hover:text-slate-300">Terms</a>
            <a href="#" className="hover:text-slate-300">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
