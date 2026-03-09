'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PRICING_PLANS } from '@/lib/stripe';
import { createCheckoutSession } from '@/lib/stripe';
import { getCurrentUser } from '@/lib/firebase/client';
import { useToast } from '@/components/ToastProvider';

export default function PricingPage() {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const { addToast } = useToast();

  async function handleSubscribe(plan: typeof PRICING_PLANS[0]) {
    if (plan.price === 0) return; // Free plan

    const user = getCurrentUser();
    if (!user) {
      window.location.href = '/signin';
      return;
    }

    if (!plan.priceId) {
      addToast('Stripe not configured — add NEXT_PUBLIC_STRIPE_PRO_PRICE_ID to env', 'warning');
      return;
    }

    setLoadingPlan(plan.id);
    try {
      const { url, error } = await createCheckoutSession(plan.priceId, user.uid);
      if (error) {
        addToast(error, 'error');
      } else if (url) {
        window.location.href = url;
      }
    } finally {
      setLoadingPlan(null);
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      {/* Header */}
      <div className="text-center mb-14">
        <h1 className="text-4xl sm:text-5xl font-black mb-4">
          Simple, <span className="gradient-text">Honest Pricing</span>
        </h1>
        <p className="text-slate-400 text-xl max-w-2xl mx-auto">
          One booked member pays for years of GymFixer. Start free, upgrade when you are ready.
        </p>
      </div>

      {/* Plans */}
      <div className="grid sm:grid-cols-3 gap-6 mb-16">
        {PRICING_PLANS.map(plan => (
          <div
            key={plan.id}
            className={`relative rounded-xl p-6 ${
              plan.popular
                ? 'border-2 border-gymPurple-600 bg-gymPurple-900/20'
                : 'border border-gymBorder bg-gymCard'
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gym-gradient rounded-full text-white text-xs font-bold">
                Most Popular
              </div>
            )}

            <div className="mb-5">
              <h2 className="text-xl font-bold text-slate-100 mb-1">{plan.name}</h2>
              <div className="text-4xl font-black text-slate-100 mb-2">
                {plan.price === 0 ? 'Free' : (
                  <>${plan.price}<span className="text-lg text-slate-400 font-normal">/mo</span></>
                )}
              </div>
              <p className="text-sm text-slate-400">{plan.description}</p>
            </div>

            <ul className="space-y-2.5 mb-6">
              {plan.features.map(feature => (
                <li key={feature} className="flex items-start gap-2 text-sm text-slate-300">
                  <span className={`flex-shrink-0 mt-0.5 ${plan.popular ? 'text-gymPurple-400' : 'text-emerald-500'}`}>✓</span>
                  {feature}
                </li>
              ))}
            </ul>

            {plan.price === 0 ? (
              <Link href="/app/funnels/new" className={`block text-center py-2.5 rounded-lg font-semibold text-sm transition-all ${
                plan.popular ? 'gym-btn-primary' : 'gym-btn-secondary'
              }`}>
                {plan.cta}
              </Link>
            ) : (
              <button
                onClick={() => void handleSubscribe(plan)}
                disabled={!!loadingPlan}
                className={`w-full py-2.5 rounded-lg font-semibold text-sm transition-all disabled:opacity-50 ${
                  plan.popular ? 'gym-btn-primary' : 'gym-btn-secondary'
                }`}
              >
                {loadingPlan === plan.id ? 'Loading...' : plan.priceId ? plan.cta : `${plan.cta} (Coming Soon)`}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-black text-center mb-8 text-slate-100">Pricing FAQ</h2>
        <div className="space-y-4">
          {[
            { q: 'Can I cancel anytime?', a: 'Yes. Cancel from your Settings page at any time. No penalties, no questions asked. Your data stays accessible on the Free plan.' },
            { q: 'What counts as a lead?', a: 'Any submission through your public funnel page. Simulation runs do not count toward your monthly lead limit.' },
            { q: 'Do I need Stripe to use GymFixer?', a: 'No. The core funnel builder, lead pipeline, and simulator work completely without Stripe. Stripe is only needed if you want to accept subscription payments.' },
            { q: 'Is there a free trial for paid plans?', a: 'Yes — 14-day free trial on Pro and Pro+. No credit card required to start the trial.' },
          ].map(item => (
            <details key={item.q} className="gym-card group">
              <summary className="p-5 cursor-pointer list-none flex items-center justify-between font-semibold text-slate-100">
                {item.q}
                <span className="text-gymPurple-400 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="px-5 pb-5 text-slate-400 leading-relaxed border-t border-gymBorder pt-4">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
