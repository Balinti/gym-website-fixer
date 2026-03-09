import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeKey) {
    return NextResponse.json({ error: 'Stripe is not configured on this deployment.' }, { status: 503 });
  }

  try {
    const body = await request.json() as { priceId?: string; uid?: string };
    const { priceId, uid } = body;

    if (!priceId || !uid) {
      return NextResponse.json({ error: 'Missing priceId or uid' }, { status: 400 });
    }

    const { default: Stripe } = await import('stripe');
    const stripe = new Stripe(stripeKey, { apiVersion: '2026-02-25.clover' });

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://gym-website-fixer.vercel.app';

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${appUrl}/app/settings?session_id={CHECKOUT_SESSION_ID}&success=1`,
      cancel_url: `${appUrl}/pricing?cancelled=1`,
      client_reference_id: uid,
      metadata: { uid, app: 'gym-website-fixer' },
      subscription_data: {
        metadata: { uid, app: 'gym-website-fixer' },
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error('create-checkout-session error:', err);
    const message = err instanceof Error ? err.message : 'Failed to create checkout session';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
