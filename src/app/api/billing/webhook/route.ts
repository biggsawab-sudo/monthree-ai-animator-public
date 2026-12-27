import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function POST(request: NextRequest) {
  const secret = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret || !webhookSecret || !supabaseUrl || !serviceKey) return NextResponse.json({ error: 'Webhook billing non configuré.' }, { status: 503 });
  const stripe = new Stripe(secret);
  const signature = request.headers.get('stripe-signature');
  if (!signature) return NextResponse.json({ error: 'Signature Stripe absente.' }, { status: 400 });
  let event: Stripe.Event;
  try { event = stripe.webhooks.constructEvent(await request.text(), signature, webhookSecret); }
  catch { return NextResponse.json({ error: 'Signature webhook invalide.' }, { status: 400 }); }
  const db = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } });
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    if (session.mode === 'subscription' && session.subscription && session.customer) {
      const subscriptionId = typeof session.subscription === 'string' ? session.subscription : session.subscription.id;
      const customerId = typeof session.customer === 'string' ? session.customer : session.customer.id;
      const email = session.customer_details?.email || session.customer_email || null;
      const plan = session.metadata?.monthree_plan || 'creator';
      const { error } = await db.from('monthree_billing_subscriptions').upsert({ stripe_customer_id: customerId, stripe_subscription_id: subscriptionId, email, plan, status: 'checkout_complete', updated_at: new Date().toISOString() }, { onConflict: 'stripe_customer_id' });
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    }
  }
  if (event.type === 'customer.subscription.created' || event.type === 'customer.subscription.updated' || event.type === 'customer.subscription.deleted') {
    const sub = event.data.object as Stripe.Subscription;
    const customerId = typeof sub.customer === 'string' ? sub.customer : sub.customer.id;
    const plan = sub.metadata.monthree_plan || 'creator';
    const { error } = await db.from('monthree_billing_subscriptions').upsert({ stripe_customer_id: customerId, stripe_subscription_id: sub.id, plan, status: sub.status, current_period_end: new Date(sub.current_period_end * 1000).toISOString(), updated_at: new Date().toISOString() }, { onConflict: 'stripe_customer_id' });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ received: true });
}
