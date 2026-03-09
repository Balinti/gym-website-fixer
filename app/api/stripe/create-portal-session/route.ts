import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeKey) {
    return NextResponse.json({ error: 'Stripe is not configured.' }, { status: 503 });
  }

  try {
    const body = await request.json() as { uid?: string; customerId?: string };
    const { uid, customerId } = body;

    if (!uid && !customerId) {
      return NextResponse.json({ error: 'Missing uid or customerId' }, { status: 400 });
    }

    const { default: Stripe } = await import('stripe');
    const stripe = new Stripe(stripeKey, { apiVersion: '2026-02-25.clover' });

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://gym-website-fixer.vercel.app';

    let resolvedCustomerId = customerId;
    if (!resolvedCustomerId && uid) {
      const customers = await stripe.customers.search({
        query: `metadata['uid']:'${uid}'`,
        limit: 1,
      });
      if (customers.data.length > 0) {
        resolvedCustomerId = customers.data[0].id;
      } else {
        return NextResponse.json({ error: 'No Stripe customer found for this user' }, { status: 404 });
      }
    }

    if (!resolvedCustomerId) {
      return NextResponse.json({ error: 'Could not resolve customer ID' }, { status: 400 });
    }

    const portalSession = await stripe.billingPortal.sessions.create({
      customer: resolvedCustomerId,
      return_url: `${appUrl}/app/settings`,
    });

    return NextResponse.json({ url: portalSession.url });
  } catch (err) {
    console.error('create-portal-session error:', err);
    const message = err instanceof Error ? err.message : 'Failed to create portal session';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
