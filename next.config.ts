import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const nextConfig = (phase: string): NextConfig => ({
  // Keep development and production Webpack chunks from overwriting each other.
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next-build",
  images: { remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }] },
});

export default nextConfig;
