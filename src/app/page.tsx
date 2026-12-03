import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { getOrderedCouple } from "@/config/wedding";
import { OG_IMAGE_SIZE } from "@/lib/og-image";
import type { GuestSide } from "@/types/wedding";
import { InvitationExperience } from "@/components/invitation-book/InvitationExperience";

interface HomePageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

function getSingleParam(value: string | string[] | undefined): string | null {
  if (typeof value === "string") return value;
  if (Array.isArray(value) && value.length > 0) return value[0] ?? null;
  return null;
}

function resolveSideFromParams(params: {
  [key: string]: string | string[] | undefined;
}): GuestSide {
  const rawSide = getSingleParam(params.side)?.toLowerCase();
  const rawShort = getSingleParam(params.v)?.toLowerCase();
  if (rawSide === "bride" || rawShort === "b") {
    return "bride";
  }
  return "groom";
}

export async function generateMetadata({
  searchParams,
}: HomePageProps): Promise<Metadata> {
  const resolvedParams = await searchParams;
  const side = resolveSideFromParams(resolvedParams);
  const ordered = getOrderedCouple(side);

  const title = ordered.seoTitle;
  const description =
    side === "bride"
      ? "Join us in celebrating the sacred Chakravarti Vivah of Anshu and Chirag, rooted in Jain traditions, devotion and blessings."
      : "Join us in celebrating the sacred Chakravarti Vivah of Chirag and Anshu, rooted in Jain traditions, devotion and blessings.";
  const ogImageUrl = `/api/og?side=${side}`;
  const ogAlt =
    side === "bride"
      ? "Anshu ❤️ Chirag | Chakravarti Vivah 2027 — Hatta, Madhya Pradesh"
      : "Chirag ❤️ Anshu | Chakravarti Vivah 2027 — Hatta & Neemuch, Madhya Pradesh";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      siteName: title,
      type: "website",
      locale: "en_IN",
      alternateLocale: ["hi_IN"],
      images: [
        {
          url: ogImageUrl,
          width: OG_IMAGE_SIZE.width,
          height: OG_IMAGE_SIZE.height,
          alt: ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

/**
 * Signals to Next.js 16 Cache Components that this route has intentional
 * request-bound metadata (side-aware WhatsApp previews via ?side= / ?v=)
 * while still allowing the main invitation shell to prerender cleanly.
 */
async function DynamicMetadataMarker() {
  await connection();
  return null;
}

export default function HomePage() {
  return (
    <>
      <InvitationExperience />
      <Suspense fallback={null}>
        <DynamicMetadataMarker />
      </Suspense>
    </>
  );
}
