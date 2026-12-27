const FAL_MODEL = "fal-ai/wan/v2.7";

function falHeaders() {
  const key = process.env.FAL_KEY;
  if (!key) throw new Error("FAL_KEY is missing. Add it to the server environment.");
  return {
    Authorization: `Key ${key}`,
    "Content-Type": "application/json",
  };
}

export type GenerationInput = {
  prompt: string;
  mode?: "text" | "image";
  imageUrl?: string;
  duration?: number;
  aspectRatio?: "9:16" | "16:9" | "1:1";
};

export async function submitVideo(input: GenerationInput) {
  const mode = input.mode === "image" ? "image-to-video" : "text-to-video";
  const model = `${FAL_MODEL}/${mode}`;
  const duration = Math.min(15, Math.max(2, Number(input.duration) || 5));
  const aspectRatio = input.aspectRatio || "9:16";
  const prompt = [
    input.prompt.trim(),
    `Create a ${duration}-second video, aspect ratio ${aspectRatio}.`,
    "Preserve coherent motion, cinematic lighting, and visual consistency.",
  ].join("\n\n");

  const payload: Record<string, unknown> = { prompt };
  if (input.mode === "image") {
    if (!input.imageUrl || !/^https:\/\//i.test(input.imageUrl)) {
      throw new Error("Image-to-video requires a publicly accessible HTTPS image URL.");
    }
    payload.image_url = input.imageUrl;
  }

  const response = await fetch(`https://queue.fal.run/${model}`, {
    method: "POST",
    headers: falHeaders(),
    body: JSON.stringify(payload),
    cache: "no-store",
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data?.detail || data?.error || "fal.ai rejected the generation request.");
  }
  return { requestId: data.request_id as string, model };
}

export async function getVideoStatus(requestId: string) {
  if (!/^[a-zA-Z0-9-]{12,80}$/.test(requestId)) {
    throw new Error("Invalid generation request ID.");
  }
  const model = FAL_MODEL + "/text-to-video";
  const statusUrl = `https://queue.fal.run/${FAL_MODEL}/requests/${requestId}/status`;
  const statusResponse = await fetch(statusUrl, {
    headers: falHeaders(),
    cache: "no-store",
  });
  const status = await statusResponse.json();
  if (!statusResponse.ok) throw new Error(status?.detail || "Unable to read generation status.");

  if (status.status !== "COMPLETED") return { requestId, status: status.status };

  const resultResponse = await fetch(
    `https://queue.fal.run/${FAL_MODEL}/requests/${requestId}`,
    { headers: falHeaders(), cache: "no-store" },
  );
  const result = await resultResponse.json();
  if (!resultResponse.ok) throw new Error(result?.detail || "Unable to retrieve generated video.");
  return {
    requestId,
    status: status.status,
    videoUrl: result.video?.url || result.video_url || null,
    result,
  };
}
