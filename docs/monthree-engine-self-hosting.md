# Monthree Engine — self-hosted video generation

Monthree now exposes its own generation API and provider router. The web product owns prompt handling, job submission/status, UI, and output presentation; the inference model is a pluggable backend.

## Switch from fal.ai to a self-hosted Wan runtime

Set these server-side Vercel environment variables (Production and Preview as appropriate):

- `MONTHREE_ENGINE_URL`: base URL of a private/secured inference gateway
- `MONTHREE_ENGINE_TOKEN`: optional bearer token expected by that gateway

When `MONTHREE_ENGINE_URL` is present, Monthree routes jobs to it. Otherwise the existing fal.ai adapter remains as fallback.

## Gateway contract

`POST /jobs` JSON body:
```json
{
  "product": "monthree",
  "model": "wan-video",
  "prompt": "A cinematic scene...",
  "mode": "text",
  "duration": 5,
  "aspectRatio": "9:16"
}
```

Return `{ "id": "job-id", "status": "QUEUED" }`. For image-to-video, include `imageUrl`.

`GET /jobs/{id}` should return status (`QUEUED`, `RUNNING`, `COMPLETED`, `FAILED`) and on success a `videoUrl` (or `video_url`) accessible to the browser.

## Important reality

This is Monthree's own orchestration layer, not a newly trained video foundation model. For credit-free provider usage, the Wan model runtime must run on GPU hardware you control or have access to. A remote GPU service may still charge compute fees; a local GPU consumes power and has hardware requirements. Never expose the gateway token in client-side environment variables. Restrict the gateway to Monthree server traffic and validate requests/rate limits there.
