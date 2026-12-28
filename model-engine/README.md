# Monthree Video Core 0.1 — Self-hosted model inference

This is the first deployable **self-hosted video model service** for Monthree AI Studio. It runs local GPU inference with the open Wan2.1 T2V 1.3B Diffusers checkpoint rather than sending prompts to fal.ai. The base checkpoint is Apache-2.0 licensed.

## Honest status
- Service and inference code: added to the Monthree repository.
- Base model: downloaded automatically from Hugging Face at first service start.
- Real video generation: requires an NVIDIA CUDA GPU host and model download; it is not running on Vercel or in this GitHub repository yet.
- Monthree's own fine-tuned weights: **not trained yet**. This initial release is Monthree's engine around an open foundation model, not a newly trained foundation model.
- Initial API: text-to-video only, short clips up to 10 seconds. Image-to-video, character LoRA, long-sequence consistency and multi-shot stitching are follow-on work.

## Run on an NVIDIA GPU machine
Install Docker + NVIDIA Container Toolkit, then:

```bash
docker build -t monthree-video-core ./model-engine
docker run --gpus all -p 8000:8000 -v monthree-models:/models -v monthree-outputs:/outputs monthree-video-core
```

Check `GET http://localhost:8000/health`. Submit a job:

```bash
curl -X POST http://localhost:8000/jobs -H 'Content-Type: application/json' -d '{"prompt":"A cinematic strawberry family in a modern kitchen, expressive 3D animation","duration":5,"aspectRatio":"16:9","mode":"text-to-video"}'
```

Poll `GET /jobs/{id}` until `status=completed`; the result contains `videoUrl`. Mount or expose the output directory through a secure static/object-storage layer before using the URL outside the container.

## Connect to Monthree web
Set the Next.js server environment variable `MONTHREE_ENGINE_URL` to the reachable service URL and `MONTHREE_ENGINE_TOKEN` to a long random secret shared by the gateway and engine. Put the service behind HTTPS and an authenticated reverse proxy; do not expose an unauthenticated GPU endpoint to the public internet. The current service starter does not yet validate the shared token itself.

## Model customization roadmap
1. Collect/curate licensed video-caption pairs and consented character/style references.
2. Keep a train/validation split, source/licensing manifest, caption metadata and safety review.
3. Fine-tune adapter/LoRA weights on Wan2.1 for Monthree's CGI style and character continuity; do not redistribute base weights without following upstream terms.
4. Evaluate motion, prompt fidelity, identity consistency, artifacts and bias; version the Monthree adapter separately from the upstream base model.
5. Publish a model card and use `MONTHREE_MODEL_ID` for a compatible fine-tuned Diffusers checkpoint.

## Hardware
The 1.3B model is the practical starting point, but GPU memory, throughput and clip size vary by precision and offload. A GPU server is required for useful production inference; free cloud tiers are not a reliable unlimited video-generation solution.
