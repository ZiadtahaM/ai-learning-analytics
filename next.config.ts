import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/ai-learning-analytics",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
