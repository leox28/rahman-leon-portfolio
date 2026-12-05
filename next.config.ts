import type { NextConfig } from "next";

const REPO_NAME = "rahman-leon-portfolio";

const nextConfig: NextConfig = {
  // Static export so GitHub Pages can serve the site without a server.
  output: "export",
  // GitHub Pages serves this repo under /<repo-name>/.
  basePath: `/${REPO_NAME}`,
  trailingSlash: true,
  images: {
    // Static export can't run the image optimizer.
    unoptimized: true,
  },
  allowedDevOrigins: ["127.0.0.1"],
  turbopack: {
    root: process.cwd(),
  },
  experimental: {
    turbopackMinify: false,
  },
};

export default nextConfig;