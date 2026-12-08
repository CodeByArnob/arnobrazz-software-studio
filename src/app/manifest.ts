import type { MetadataRoute } from "next";
import { assetUrl, BASE_PATH } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Arnobrazz Software Studio",
    short_name: "Arnobrazz",
    description:
      "Independent software company building practical desktop, mobile, and Smart TV software.",
    start_url: BASE_PATH ? `${BASE_PATH}/` : "/",
    display: "standalone",
    background_color: "#0d0d0d",
    theme_color: "#eb5939",
    icons: [
      {
        src: assetUrl("/icon.svg"),
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
