/**
 * Monthree Engine Router
 *
 * Monthree owns the generation API, request validation and provider abstraction.
 * Set MONTHREE_ENGINE_URL to a compatible self-hosted inference gateway (e.g. a Wan
 * model running on your own GPU/ComfyUI wrapper) to route jobs there instead of fal.ai.
 * Gateway contract:
 *   POST {baseUrl}/jobs JSON { prompt, mode, imageUrl?, duration, aspectRatio, model:"wan-video" }
 *     -> { id | requestId, status? }
 *   GET  {baseUrl}/jobs/{id}
 *     -> { id, status: QUEUED|RUNNING|COMPLETED|FAILED, videoUrl?, error? }
 *
 * This layer is Monthree's own orchestration, not a claim that we trained a foundation
 * video model. A compatible model runtime and compute still have to be supplied.
 */
import { submitVideo as submitFalVideo, getVideoStatus as getFalVideoStatus } from "@/lib/fal";

export type MonthreeGenerationInput = {
  prompt: string;
  mode?: "text" | "image";
  imageUrl?: string;
  duration?: number;
  aspectRatio?: "9:16" | "16:9" | "1:1";
};

function engineUrl() {
  return process.env.MONTHREE_ENGINE_URL?.trim().replace(/\/$/, "");
}

function engineHeaders() {
  const token = process.env.MONTHREE_ENGINE_TOKEN;
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function submitMonthreeVideo(input: MonthreeGenerationInput) {
  const baseUrl = engineUrl();
  if (!baseUrl) return submitFalVideo(input);

  const response = await fetch(`${baseUrl}/jobs`, {
    method: "POST",
    headers: engineHeaders(),
    body: JSON.stringify({ ...input, model: "wan-video", product: "monthree" }),
    cache: "no-store",
    signal: AbortSignal.timeout(30_000),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || data.detail || `Monthree Engine rejected request (${response.status}).`);
  const requestId = data.requestId || data.id;
  if (typeof requestId !== "string" || !requestId) throw new Error("Monthree Engine response missing job id.");
  return { requestId, model: "monthree/wan-video", provider: "monthree-engine" };
}

export async function getMonthreeVideoStatus(requestId: string) {
  const baseUrl = engineUrl();
  if (!baseUrl) return getFalVideoStatus(requestId);

  if (!/^[a-zA-Z0-9_-]{1,160}$/.test(requestId)) throw new Error("Invalid generation request ID.");
  const response = await fetch(`${baseUrl}/jobs/${encodeURIComponent(requestId)}`, {
    headers: engineHeaders(),
    cache: "no-store",
    signal: AbortSignal.timeout(20_000),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || data.detail || `Monthree Engine status failed (${response.status}).`);
  const status = String(data.status || "RUNNING").toUpperCase();
  const normalized = status === "DONE" || status === "SUCCESS" ? "COMPLETED"
    : status === "PENDING" || status === "WAITING" ? "IN_QUEUE"
    : status === "PROCESSING" ? "IN_PROGRESS"
    : status;
  return {
    requestId,
    status: normalized,
    videoUrl: data.videoUrl || data.video_url || data.output?.video_url || data.output?.url || null,
    error: data.error || data.detail || null,
    model: "monthree/wan-video",
    provider: "monthree-engine",
  };
}

export function getMonthreeEngineInfo() {
  return {
    engine: engineUrl() ? "monthree-engine" : "fal-compatible",
    configured: Boolean(engineUrl()),
    modelFamily: "Wan video",
    note: engineUrl()
      ? "Monthree routes generation through its own API to the configured model runtime."
      : "Monthree generation API is active; the current fallback provider is fal.ai. Configure MONTHREE_ENGINE_URL to switch to your own runtime.",
  };
}
