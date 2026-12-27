# Monthree web deployment

## Vercel + GitHub
1. Connect the repository `biggsawab-sudo/monthree-ai-animator-public` to Vercel.
2. Use the Next.js framework preset, root directory `.`, build command `npm run build`.
3. Add server environment variables from `.env.example` in Vercel Project Settings. Only the Supabase publishable key and app URL are public; fal.ai, Stripe secret, Stripe webhook signing and Supabase service-role keys are server-only.
4. Apply Supabase migrations, create Stripe recurring Price IDs and configure the Stripe webhook endpoint.
5. Deploy and test account creation, cloud save/restore, video generation, MP4 assembly, Stripe test checkout and webhook updates before using live payment keys.

## Current limitation
A Vercel project must be connected to the GitHub repository and provider credentials/environment variables must be set by the account owner. A GitHub Actions build success is not a deployed/live site. Large FFmpeg server-side jobs are not suitable for standard Vercel serverless functions; the MP4 Studio currently assembles local files in the browser.
