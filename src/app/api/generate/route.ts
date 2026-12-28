import { NextRequest, NextResponse } from "next/server";
import { submitMonthreeVideo } from "@/lib/monthree-engine";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
    if (prompt.length < 8 || prompt.length > 3000) {
      return NextResponse.json({ error: "Prompt must contain 8 to 3000 characters." }, { status: 400 });
    }
    const mode = body.mode === "image" ? "image" : "text";
    const duration = Number(body.duration || 5);
    if (!Number.isFinite(duration) || duration < 2 || duration > 15) {
      return NextResponse.json({ error: "Duration must be between 2 and 15 seconds." }, { status: 400 });
    }
    const aspectRatio = ["9:16", "16:9", "1:1"].includes(body.aspectRatio) ? body.aspectRatio : "9:16";
    const imageUrl = typeof body.imageUrl === "string" ? body.imageUrl.trim() : undefined;
    if (mode === "image" && (!imageUrl || !/^https:\/\//i.test(imageUrl))) {
      return NextResponse.json({ error: "Image-to-video requires a public HTTPS image URL." }, { status: 400 });
    }
    const job = await submitMonthreeVideo({ prompt, mode, imageUrl, duration, aspectRatio });
    return NextResponse.json({ ...job, status: "IN_QUEUE" }, { status: 202 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Generation request failed.";
    const status = message.includes("FAL_KEY") || message.includes("MONTHREE_ENGINE_URL") ? 503 : 502;
    return NextResponse.json({ error: message }, { status });
  }
}
