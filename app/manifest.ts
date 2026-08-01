import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Camryn Pearson — Designer & Developer",
    short_name: "Camryn Pearson",
    start_url: "/",
    display: "standalone",
    background_color: "#12161f",
    theme_color: "#12161f",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}