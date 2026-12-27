# Monthree AI video engine — first backend milestone

## Current integration

Monthree now has server-side routes that submit video jobs to fal.ai's Wan 2.7 API and check the queue/result:
- `POST /api/generate` — JSON: `{ prompt, mode: "text" | "image", imageUrl?, duration?, aspectRatio? }`
- `GET /api/generate/{requestId}` — returns queue status and, when completed, the generated video URL.

The model key is fixed server-side to `fal-ai/wan/v2.7`; clients cannot supply arbitrary model endpoints. The API key is read only from `FAL_KEY` and must never be exposed through a client variable or committed to Git.

## Setup

1. Create a fal.ai API key in your account.
2. In your hosting provider's environment settings, add `FAL_KEY` (server-only).
3. Deploy the Next.js app and call the generation route from the studio UI.
4. Check status until `COMPLETED`, then display/download the returned MP4 URL.

Local setup: copy `.env.example` to `.env.local`, set the key, then run `npm install` and `npm run dev`.

## Important

This is the first real generation API connection, not yet a full commercial production platform. fal.ai inference is usage-billed; open model access does not mean hosted GPU rendering is unlimited or free. Generated media URLs may expire, so Monthree must copy finished videos into durable storage.

Before public production, add user authentication, persistent job/history storage, per-user quotas and credit accounting, rate limiting, moderation, private asset storage, and webhook verification. The current endpoints do not yet enforce user credits or persist jobs. Character/scene reference memory, storyboard-to-shot generation, clip assembly, and MP4 export are the next engine milestones.
