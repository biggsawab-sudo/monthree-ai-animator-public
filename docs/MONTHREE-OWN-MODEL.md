# Monthree — own video AI model strategy

Monthree Video Core 0.1 is the first self-hosted inference stack. It uses Wan2.1 T2V 1.3B Diffusers as the open foundation and is designed to host Monthree fine-tuned weights.

## Milestones
- [x] Add standalone GPU inference API, Docker packaging, job status API and MP4 output.
- [x] Document GPU deployment and Monthree web gateway connection.
- [ ] Provision a GPU host and download model weights.
- [ ] Run a real prompt-to-MP4 acceptance test and record GPU/VRAM/runtime.
- [ ] Add image-to-video checkpoint and image upload flow.
- [ ] Prepare licensed training dataset and character/style clips.
- [ ] Train and evaluate Monthree LoRA/adapters; publish model card, version and checkpoint.
- [ ] Add persistent job queue, object storage, auth, quotas and observability before public launch.
- [ ] Optimize memory/latency and extend duration through scene-by-scene generation and stitching.

A newly trained foundation model from scratch would require large-scale video datasets, distributed training and substantial GPU infrastructure. The initial open-base + Monthree fine-tuning route is a practical step toward a genuinely customized model while keeping inference under Monthree's control.
