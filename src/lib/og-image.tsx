import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import type { GuestSide } from "@/types/wedding";

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
};

/**
 * Renders the 1200x630 WhatsApp / Social Open Graph invitation preview card
 * ordered for the requested family side ("CHIRAG & ANSHU" vs "ANSHU & CHIRAG").
 */
export async function renderWeddingOgImage(
  side: GuestSide = "groom"
): Promise<ImageResponse> {
  const heroPath = path.join(
    process.cwd(),
    "public/images/couple/couple-hero.jpg"
  );
  const heroBuffer = await readFile(heroPath);
  const heroDataUri = `data:image/jpeg;base64,${heroBuffer.toString("base64")}`;

  const coupleHeadline = side === "bride" ? "ANSHU & CHIRAG" : "CHIRAG & ANSHU";
  const coupleAlt = side === "bride" ? "Anshu and Chirag" : "Chirag and Anshu";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background:
            "linear-gradient(135deg, #4A1520 0%, #681B29 48%, #3F101A 100%)",
          padding: 28,
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Outer Antique Gold Double Border */}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            border: "2px solid #D59A48",
            borderRadius: 20,
            padding: "28px 42px",
            background:
              "radial-gradient(circle at 25% 50%, rgba(255,248,235,0.08) 0%, transparent 65%)",
          }}
        >
          {/* Left Editorial Invitation Copy */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              justifyContent: "center",
              width: "58%",
              paddingRight: 28,
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 20,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "#E7C37B",
                marginBottom: 14,
              }}
            >
              SACRED INVITATION
            </div>

            <div
              style={{
                display: "flex",
                fontSize: 64,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: "#FFF8EB",
                lineHeight: 1.08,
              }}
            >
              {coupleHeadline}
            </div>

            <div
              style={{
                display: "flex",
                fontSize: 30,
                fontStyle: "italic",
                color: "#F1D79B",
                marginTop: 12,
              }}
            >
              Chakravarti Vivah
            </div>

            <div
              style={{
                width: 180,
                height: 2,
                background:
                  "linear-gradient(90deg, #D59A48 0%, rgba(213,154,72,0.15) 100%)",
                marginTop: 22,
                marginBottom: 22,
              }}
            />

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
                color: "#FFF8EB",
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: 26,
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                }}
              >
                25 – 26 JANUARY 2027
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: 21,
                  color: "#E8B9A1",
                }}
              >
                Hatta, District Damoh, Madhya Pradesh
              </div>
            </div>

            <div
              style={{
                display: "flex",
                marginTop: 28,
                fontSize: 17,
                fontStyle: "italic",
                color: "#E7C37B",
              }}
            >
              A Sacred Celebration of Love, Faith &amp; Togetherness
            </div>
          </div>

          {/* Right Framed Custom Couple Portrait */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "40%",
              height: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                width: 390,
                height: 505,
                padding: 10,
                borderRadius: "195px 195px 18px 18px",
                border: "2.5px solid #D59A48",
                background: "#FFF8EB",
                boxShadow: "0 18px 40px rgba(0,0,0,0.35)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={heroDataUri}
                alt={coupleAlt}
                width={370}
                height={485}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "top center",
                  borderRadius: "185px 185px 12px 12px",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...OG_IMAGE_SIZE,
      headers: {
        "Cache-Control": "public, max-age=86400, s-maxage=86400",
      },
    }
  );
}
