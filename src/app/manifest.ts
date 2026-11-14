import type { MetadataRoute } from "next";

const CANVAS = "#0b0c09";

/** Lets phones install Basquet to the home screen and open it full screen, like the app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Basquet",
    short_name: "Basquet",
    description: "Baskets of tokenized stocks on Base, from $5. Buy them, share them or send them as gifts.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: CANVAS,
    theme_color: CANVAS,
    categories: ["finance"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Baskets", url: "/baskets", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Portfolio", url: "/portfolio", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
    ],
  };
}
