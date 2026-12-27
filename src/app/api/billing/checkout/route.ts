import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const plan = body.plan === 'creator' ? 'creator' : body.plan === 'studio' ? 'studio' : null;
    if (!plan) return NextResponse.json({ error: 'Plan invalide.' }, { status: 400 });
    const secret = process.env.STRIPE_SECRET_KEY;
    const price = plan === 'creator' ? process.env.STRIPE_PRICE_CREATOR_MONTHLY : process.env.STRIPE_PRICE_STUDIO_MONTHLY;
    const appUrl = process.env.NEXT_PUBLIC_APP_URL;
    if (!secret || !price || !appUrl) return NextResponse.json({ error: 'Stripe n’est pas encore configuré. Ajoute STRIPE_SECRET_KEY, les deux Price IDs et NEXT_PUBLIC_APP_URL dans les variables du déploiement.' }, { status: 503 });
    const stripe = new Stripe(secret);
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      line_items: [{ price, quantity: 1 }],
      success_url: `${appUrl}/plans?checkout=success`,
      cancel_url: `${appUrl}/plans?checkout=cancel`,
      allow_promotion_codes: true,
      subscription_data: { metadata: { monthree_plan: plan } },
      metadata: { monthree_plan: plan },
    });
    return NextResponse.json({ url: session.url });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Erreur Stripe.' }, { status: 500 });
  }
}
