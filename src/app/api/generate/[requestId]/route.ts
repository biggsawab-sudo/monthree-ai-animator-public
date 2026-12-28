import { NextRequest, NextResponse } from "next/server";
import { getMonthreeVideoStatus } from "@/lib/monthree-engine";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_request: NextRequest, context: { params: Promise<{ requestId: string }> }) {
  try {
    const { requestId } = await context.params;
    return NextResponse.json(await getMonthreeVideoStatus(requestId));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to check generation.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
