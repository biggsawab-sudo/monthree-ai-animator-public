import { NextResponse } from "next/server";
import { getMonthreeEngineInfo } from "@/lib/monthree-engine";
export const dynamic = "force-dynamic";
export async function GET() {
  return NextResponse.json(getMonthreeEngineInfo());
}
