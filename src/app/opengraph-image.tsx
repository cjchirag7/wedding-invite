import { OG_IMAGE_SIZE, renderWeddingOgImage } from "@/lib/og-image";

export const alt =
  "Chirag ❤️ Anshu | Chakravarti Vivah 2027 — Hatta & Neemuch, Madhya Pradesh";
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return renderWeddingOgImage("groom");
}
