import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  agentRules: false,
  outputFileTracingIncludes: {
    "/[track]/[subject]/[id]": [
      "./content/**/*",
      "./content/.ingestion-manifest.json",
    ],
    "/exams/[examSlug]/[id]": [
      "./content/**/*",
      "./content/.ingestion-manifest.json",
    ],
  },
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
