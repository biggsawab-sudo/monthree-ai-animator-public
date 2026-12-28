"""Monthree Video Core: self-hosted Wan2.1 inference service.

Loads the open Apache-2.0 Wan2.1 1.3B video foundation model locally.
A Monthree fine-tuned checkpoint can be selected with MONTHREE_MODEL_ID.
This service runs actual inference only when deployed on a compatible GPU.
"""
import os
import uuid
import threading
import traceback
from pathlib import Path
from typing import Optional

import torch
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from diffusers import WanPipeline
from diffusers.schedulers.scheduling_unipc_multistep import UniPCMultistepScheduler
from diffusers.utils import export_to_video

MODEL_ID = os.getenv("MONTHREE_MODEL_ID", "Wan-AI/Wan2.1-T2V-1.3B-Diffusers")
OUTPUT_DIR = Path(os.getenv("MONTHREE_OUTPUT_DIR", "/outputs"))
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
app = FastAPI(title="Monthree Video Core", version="0.1.0")
pipeline = None
jobs = {}
lock = threading.Lock()

class GenerateRequest(BaseModel):
    prompt: str = Field(min_length=3, max_length=4000)
    mode: str = "text-to-video"
    imageUrl: Optional[str] = None
    duration: int = Field(default=5, ge=2, le=10)
    aspectRatio: str = "16:9"
    model: str = "monthree-video-core-0.1"
    seed: Optional[int] = None

def load_pipeline():
    global pipeline
    if pipeline is not None:
        return pipeline
    if not torch.cuda.is_available():
        raise RuntimeError("CUDA GPU unavailable. Deploy this engine on an NVIDIA GPU host.")
    dtype = torch.bfloat16 if torch.cuda.is_bf16_supported() else torch.float16
    pipeline = WanPipeline.from_pretrained(MODEL_ID, torch_dtype=dtype)
    pipeline.scheduler = UniPCMultistepScheduler(
        prediction_type="flow_prediction",
        use_flow_sigmas=True,
        num_train_timesteps=1000,
        flow_shift=3.0,
    )
    pipeline.enable_model_cpu_offload()
    return pipeline

def run_job(job_id: str, req: GenerateRequest):
    try:
        with lock:
            jobs[job_id]["status"] = "processing"
        pipe = load_pipeline()
        dims = {"16:9": (480, 832), "9:16": (832, 480), "1:1": (640, 640)}
        height, width = dims.get(req.aspectRatio, dims["16:9"])
        generator = torch.Generator(device="cuda")
        if req.seed is not None:
            generator.manual_seed(req.seed)
        frames = max(33, min(81, req.duration * 16 + 1))
        result = pipe(
            prompt=req.prompt,
            height=height,
            width=width,
            num_frames=frames,
            guidance_scale=5.0,
            num_inference_steps=30,
            generator=generator,
        ).frames[0]
        path = OUTPUT_DIR / f"{job_id}.mp4"
        export_to_video(result, str(path), fps=16)
        with lock:
            jobs[job_id].update(status="completed", videoUrl=f"/outputs/{path.name}", model=MODEL_ID)
    except Exception as exc:
        traceback.print_exc()
        with lock:
            jobs[job_id].update(status="failed", error=str(exc))

@app.get("/health")
def health():
    return {"status": "ok", "service": "monthree-video-core", "version": "0.1.0",
            "model": MODEL_ID, "gpu": torch.cuda.is_available(), "loaded": pipeline is not None}

@app.post("/jobs")
def create_job(req: GenerateRequest):
    if req.mode not in ("text-to-video", "t2v"):
        raise HTTPException(400, "This first engine version supports text-to-video. Image-to-video will be added with the I2V checkpoint.")
    job_id = str(uuid.uuid4())
    with lock:
        jobs[job_id] = {"id": job_id, "status": "queued"}
    threading.Thread(target=run_job, args=(job_id, req), daemon=True).start()
    return {"id": job_id, "status": "queued"}

@app.get("/jobs/{job_id}")
def get_job(job_id: str):
    with lock:
        item = jobs.get(job_id)
        if not item:
            raise HTTPException(404, "Unknown job")
        return dict(item)
