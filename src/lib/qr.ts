import QRCode from "qrcode";
import { WEDDING_CONFIG } from "@/config/wedding";
import type { GuestSide } from "@/types/wedding";

export function buildGuestSideUrl(side: GuestSide, origin?: string): string {
  const base = (origin || WEDDING_CONFIG.seo.suggestedDomain).replace(/\/$/, "");
  return `${base}/?side=${side}`;
}

export async function generateGuestSideQrSvg(url: string): Promise<string> {
  return QRCode.toString(url, {
    type: "svg",
    margin: 2,
    width: 220,
    errorCorrectionLevel: "M",
    color: {
      dark: "#4A1520",
      light: "#FFF8EB",
    },
  });
}

export function downloadQrSvg(svgMarkup: string, side: GuestSide): void {
  const blob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `Chirag-Anshu-Invite-${side}-QR.svg`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
