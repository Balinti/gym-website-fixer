import Link from 'next/link';

const FEATURES = [
  {
    icon: '🏗️',
    title: 'Funnel Studio',
    description: '50+ gym-specific templates for CrossFit, HIIT, Yoga, MMA, PT, and more. Customize everything in minutes.',
  },
  {
    icon: '💬',
    title: 'AI Conversation Bot',
    description: 'SMS-style qualifying conversations that feel like a real staff member — collecting names, goals, and booking intent 24/7.',
  },
  {
    icon: '📊',
    title: 'ROI Dashboard',
    description: 'See exactly how many leads converted, what your booking rate is, and the revenue impact of your after-hours system.',
  },
];

const STEPS = [
  {
    number: '01',
    title: 'Pick a Template',
    description: 'Choose from 50+ gym-specific funnel templates. Customize your headline, questions, and offer in minutes.',
  },
  {
    number: '02',
    title: 'Share Your Link',
    description: 'Get a unique funnel URL and QR code. Add it to your website, Instagram bio, or print it at the front desk.',
  },
  {
    number: '03',
    title: 'Wake Up to Leads',
    description: 'The bot qualifies leads overnight. You get a morning pipeline of warm, pre-qualified intro session bookings.',
  },
];

const STATS = [
  { value: '2,000+', label: 'Gyms using GymFixer' },
  { value: '47%', label: 'Average booking rate' },
  { value: '3.2×', label: 'ROI increase' },
  { value: '18 hrs', label: 'Avg leads captured per week' },
];

const FAQ = [
  {
    q: 'Do I need to sign up to try it?',
    a: 'No! You can build and preview a fully working funnel right now without creating an account. Your funnel is saved to your browser. Sign up later to publish it live and access lead tracking.',
  },
  {
    q: 'Does the bot actually talk to my leads?',
    a: 'Yes — visitors to your funnel page get an SMS-style conversation experience that collects their name, goal, and qualifying answers. When they\'re ready to book, they get a direct link to your calendar.',
  },
  {
    q: 'What happens after hours when I\'m closed?',
    a: 'That\'s exactly when GymFixer shines. Leads who visit your site at 11pm get an immediate automated response, go through the qualifying conversation, and can self-book your intro session — you just wake up to a full pipeline.',
  },
  {
    q: 'Can I use my own booking system?',
    a: 'Yes. You paste your booking URL (Mindbody, Acuity, Calendly, Gymdesk, whatever you use) into the funnel settings and the bot sends leads directly there.',
  },
  {
    q: 'What if I have multiple gym locations?',
    a: 'You can create separate funnels for each location on the Pro plan. The Pro+ plan supports up to 5 locations with a team member portal.',
  },
];

export default function LandingPage() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        {/* Background gradient blob */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full opacity-10 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, #8b5cf6 0%, transparent 70%)' }}
        />

        <div className="relative max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gymPurple-700 bg-gymPurple-900/30 text-gymPurple-300 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-gymPurple-400 animate-pulse-slow" />
            50+ templates — start for free, no signup required
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-balance leading-tight mb-6">
            Turn Website Visitors Into
            <br />
            <span className="gradient-text">Booked Intros</span> — Even After Hours
          </h1>

          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            GymFixer builds SMS-style qualifying funnels that capture leads, book intros, and fill your calendar — even while you sleep.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/app/funnels/new" className="gym-btn-primary text-base px-8 py-4">
              🚀 Build Your First Funnel — Free
            </Link>
            <Link href="/app/simulate" className="gym-btn-secondary text-base px-8 py-4">
              💬 See It In Action
            </Link>
          </div>

          <p className="mt-4 text-sm text-slate-500">No credit card. No signup. Works in 5 minutes.</p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4 border-y border-gymBorder bg-gymCard/50">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {STATS.map(stat => (
            <div key={stat.label}>
              <div className="text-3xl font-black gradient-text mb-1">{stat.value}</div>
              <div className="text-sm text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-black mb-4">
              Everything Your Gym Needs to{' '}
              <span className="gradient-text">Never Miss a Lead</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Built specifically for gym owners who are tired of losing leads to unanswered inquiries.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {FEATURES.map(f => (
              <div key={f.title} className="gym-card p-6 cursor-default">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="text-xl font-bold text-slate-100 mb-2">{f.title}</h3>
                <p className="text-slate-400 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gymCard/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-black mb-4">
              Live in <span className="gradient-text">5 Minutes</span>
            </h2>
            <p className="text-slate-400 text-lg">Three simple steps to your first automated funnel.</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-8">
            {STEPS.map((step, i) => (
              <div key={step.number} className="relative text-center">
                {i < STEPS.length - 1 && (
                  <div className="hidden sm:block absolute top-6 left-[calc(50%+40px)] right-[-calc(50%-40px)] h-px bg-gymBorder" />
                )}
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gym-gradient text-white font-black text-xl mb-4 relative z-10">
                  {step.number}
                </div>
                <h3 className="text-lg font-bold text-slate-100 mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-black mb-4">
              Simple, <span className="gradient-text">Gym-Owner Pricing</span>
            </h2>
            <p className="text-slate-400 text-lg">One booked member pays for years of GymFixer.</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {/* Free */}
            <div className="gym-card p-6">
              <div className="text-lg font-bold text-slate-100 mb-1">Free</div>
              <div className="text-4xl font-black text-slate-100 mb-4">$0<span className="text-lg text-slate-400 font-normal">/mo</span></div>
              <ul className="space-y-2 text-sm text-slate-400 mb-6">
                {['1 active funnel', '50 leads/mo', '10 templates', 'Basic bot', 'Lead pipeline'].map(f => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="text-emerald-500">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link href="/app/funnels/new" className="gym-btn-secondary w-full text-center block text-sm py-2.5">
                Get Started
              </Link>
            </div>

            {/* Pro */}
            <div className="relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gym-gradient rounded-full text-white text-xs font-bold">
                Most Popular
              </div>
              <div className="p-6 rounded-xl border-2 border-gymPurple-600" style={{ background: '#1a1a2e' }}>
                <div className="text-lg font-bold text-slate-100 mb-1">Pro</div>
                <div className="text-4xl font-black text-slate-100 mb-4">$29<span className="text-lg text-slate-400 font-normal">/mo</span></div>
                <ul className="space-y-2 text-sm text-slate-400 mb-6">
                  {['Unlimited funnels', 'Unlimited leads', 'All 50+ templates', 'Advanced builder', 'ROI dashboard', 'Full playbooks', 'CSV export'].map(f => (
                    <li key={f} className="flex items-center gap-2">
                      <span className="text-gymPurple-400">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link href="/pricing" className="gym-btn-primary w-full text-center block text-sm py-2.5">
                  Start Free Trial
                </Link>
              </div>
            </div>

            {/* Pro+ */}
            <div className="gym-card p-6">
              <div className="text-lg font-bold text-slate-100 mb-1">Pro+</div>
              <div className="text-4xl font-black text-slate-100 mb-4">$59<span className="text-lg text-slate-400 font-normal">/mo</span></div>
              <ul className="space-y-2 text-sm text-slate-400 mb-6">
                {['Everything in Pro', 'Custom branding', '5 locations', 'Team access (3)', 'Custom domain', 'API access', 'Onboarding call'].map(f => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="text-gymCyan-400">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link href="/pricing" className="gym-btn-secondary w-full text-center block text-sm py-2.5">
                Start Pro+ Trial
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gymCard/30">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-black mb-4">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {FAQ.map(item => (
              <details key={item.q} className="gym-card group">
                <summary className="p-5 cursor-pointer list-none flex items-center justify-between font-semibold text-slate-100 hover:text-white">
                  {item.q}
                  <span className="text-gymPurple-400 group-open:rotate-180 transition-transform duration-200 flex-shrink-0">
                    ▼
                  </span>
                </summary>
                <div className="px-5 pb-5 text-slate-400 leading-relaxed border-t border-gymBorder pt-4">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black mb-4">
            Stop Losing Leads <span className="gradient-text">After Hours</span>
          </h2>
          <p className="text-slate-400 text-lg mb-8">
            Build your first funnel in 5 minutes — no signup required.
          </p>
          <Link href="/app/funnels/new" className="gym-btn-primary text-lg px-10 py-4">
            🚀 Start for Free — No Credit Card
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gymBorder py-10 px-4">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gym-gradient flex items-center justify-center text-white font-black text-sm">G</div>
            <span className="font-bold"><span className="gradient-text">Gym</span><span className="text-slate-300">Fixer</span></span>
          </div>
          <div className="flex gap-6 text-sm text-slate-500">
            <Link href="/app" className="hover:text-slate-300 transition-colors">App</Link>
            <Link href="/pricing" className="hover:text-slate-300 transition-colors">Pricing</Link>
            <Link href="/app/playbooks" className="hover:text-slate-300 transition-colors">Playbooks</Link>
            <Link href="/app/challenge" className="hover:text-slate-300 transition-colors">7-Day Challenge</Link>
          </div>
          <p className="text-sm text-slate-600">© 2026 GymFixer. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
