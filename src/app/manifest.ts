import type { MetadataRoute } from "next";
import { WEDDING_CONFIG } from "@/config/wedding";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: WEDDING_CONFIG.seo.title,
    short_name: "Chirag ❤️ Anshu",
    description: WEDDING_CONFIG.seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FFF8EB",
    theme_color: "#711F2C",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
