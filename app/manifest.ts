import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.legalName,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f7f6f1",
    theme_color: "#ffffff",
    icons: [{ src: "/icon.png", sizes: "256x256", type: "image/png" }],
  };
}
