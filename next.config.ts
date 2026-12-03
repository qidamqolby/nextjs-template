import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Bundle UI dependencies together to share the Emotion context during SSR.
  bundlePagesRouterDependencies: true,
};

export default nextConfig;
