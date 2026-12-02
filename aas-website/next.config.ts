import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/aas-ai-tech-website",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;