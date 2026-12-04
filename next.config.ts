import type { NextConfig } from "next";

/**
 * Static export. Set NEXT_PUBLIC_BASE_PATH (e.g. "/en-ae") to serve the site
 * under the regional prefix used by www.loading-systems.com, so every URL keeps
 * the /en-ae/... shape and other countries' content is untouched.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
