import type { MetadataRoute } from "next";
import {
  SITE_DEFAULT_DESCRIPTION,
  SITE_NAME,
  SITE_SHORT_NAME,
} from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_SHORT_NAME,
    description: SITE_DEFAULT_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#101115",
    theme_color: "#101115",
    icons: [
      {
        src: "/icon.png",
        sizes: "80x80",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
