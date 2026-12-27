# Monthree subscription billing — Stripe

The app now includes `/plans`, a server-side subscription Checkout endpoint and a signed webhook that stores subscription state in Supabase. Never put Stripe secret keys in browser variables.

## Stripe setup
1. Create Creator and Studio recurring monthly prices in Stripe Dashboard (choose the currency, actual amount, taxes and terms yourself).
2. Add the two Price IDs as `STRIPE_PRICE_CREATOR_MONTHLY` and `STRIPE_PRICE_STUDIO_MONTHLY`.
3. Add `STRIPE_SECRET_KEY` as a server-only environment secret.
4. Register webhook endpoint `https://YOUR_DOMAIN/api/billing/webhook` for `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, and `customer.subscription.deleted`; save its signing secret as `STRIPE_WEBHOOK_SECRET`.
5. Apply `supabase/migrations/20261227233000_monthree_billing.sql` in the configured Supabase project.
6. Set `SUPABASE_SERVICE_ROLE_KEY` server-side only and `NEXT_PUBLIC_APP_URL` to the deployed origin.

## Status and limitations
Checkout and webhook code are ready to configure, but this repository cannot activate Stripe until the owner connects a Stripe account, creates real products/prices, and supplies the secrets. The webhook persists subscription status. Product feature/credit enforcement and a customer self-service cancellation portal must still be wired into generation endpoints and the signed-in user identity before calling the subscription system production-complete.
