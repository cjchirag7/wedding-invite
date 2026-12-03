import type { NextRequest } from "next/server";
import { renderWeddingOgImage } from "@/lib/og-image";
import type { GuestSide } from "@/types/wedding";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const rawSide = searchParams.get("side")?.toLowerCase();
  const rawShort = searchParams.get("v")?.toLowerCase();
  const side: GuestSide =
    rawSide === "bride" || rawShort === "b" ? "bride" : "groom";

  return renderWeddingOgImage(side);
}
