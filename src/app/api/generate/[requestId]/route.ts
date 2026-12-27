import { NextRequest, NextResponse } from "next/server";
import { getVideoStatus } from "@/lib/fal";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ requestId: string }> },
) {
  try {
    const { requestId } = await context.params;
    const result = await getVideoStatus(requestId);
    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to check generation.";
    const status = message.includes("FAL_KEY") ? 503 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
