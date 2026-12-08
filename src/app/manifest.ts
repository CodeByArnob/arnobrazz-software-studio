import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Arnobrazz Software Studio",
    short_name: "Arnobrazz",
    description:
      "Independent software company building practical desktop, mobile, and Smart TV software.",
    start_url: "/",
    display: "standalone",
    background_color: "#0d0d0d",
    theme_color: "#eb5939",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
