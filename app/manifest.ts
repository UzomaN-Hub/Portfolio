import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Uzoma Nwaiwu",
    short_name: "Uzoma",
    description: "Full-Stack Software Engineer and founder of Tavnit Technologies.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f3ef",
    theme_color: "#1c1d21",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
