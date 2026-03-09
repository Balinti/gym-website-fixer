'use client';

export async function createCheckoutSession(priceId: string, uid: string): Promise<{ url: string | null; error?: string }> {
  try {
    const response = await fetch('/api/stripe/create-checkout-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ priceId, uid }),
    });

    if (!response.ok) {
      const data = await response.json() as { error?: string };
      return { url: null, error: data.error || 'Failed to create checkout session' };
    }

    const data = await response.json() as { url: string };
    return { url: data.url };
  } catch (err) {
    console.error('createCheckoutSession error:', err);
    return { url: null, error: 'Network error — please try again' };
  }
}

export async function createPortalSession(uid: string): Promise<{ url: string | null; error?: string }> {
  try {
    const response = await fetch('/api/stripe/create-portal-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ uid }),
    });

    if (!response.ok) {
      const data = await response.json() as { error?: string };
      return { url: null, error: data.error || 'Failed to create portal session' };
    }

    const data = await response.json() as { url: string };
    return { url: data.url };
  } catch (err) {
    console.error('createPortalSession error:', err);
    return { url: null, error: 'Network error — please try again' };
  }
}

export const PRICING_PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    priceId: null,
    description: 'Start converting leads after hours',
    features: [
      '1 active funnel',
      '50 leads per month',
      '10 templates',
      'Basic conversation bot',
      'Lead pipeline view',
      '7-day challenge',
    ],
    cta: 'Get Started Free',
    popular: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 29,
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRO_PRICE_ID,
    description: 'For gyms serious about filling their calendar',
    features: [
      'Unlimited funnels',
      'Unlimited leads',
      'All 50+ templates',
      'Advanced conversation builder',
      'ROI dashboard',
      'Full playbook library',
      'QR code generator',
      'CSV lead export',
      'Priority email support',
    ],
    cta: 'Start Pro Trial',
    popular: true,
  },
  {
    id: 'pro_plus',
    name: 'Pro+',
    price: 59,
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRO_PLUS_PRICE_ID,
    description: 'Full white-label & multi-location',
    features: [
      'Everything in Pro',
      'Custom branding (your logo)',
      'Multi-location support (up to 5)',
      'Webhook integrations',
      'Custom domain for funnels',
      'Team member access (up to 3)',
      'API access',
      'Priority phone support',
      'Onboarding call with a coach',
    ],
    cta: 'Start Pro+ Trial',
    popular: false,
  },
];
