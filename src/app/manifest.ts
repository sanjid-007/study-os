import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Prostuti — Bangladesh Govt Job & Bank Exam Study Archive",
    short_name: "Prostuti",
    description:
      "Subject-first Bangladesh government job and bank exam preparation archive with previous-year question papers, topic drills, and plain-English solutions.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#09090b",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
