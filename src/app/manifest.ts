import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ro Must Go",
    short_name: "RoMustGo",
    description:
      "Demand Ro Khanna resign from CA-17. Opposition research based on public financial disclosures.",
    start_url: "/",
    display: "standalone",
    background_color: "#040406",
    theme_color: "#E11D48",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
    scope: SITE_URL,
  };
}
