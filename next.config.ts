import type { NextConfig } from "next";

// Static export for GitHub Pages. `npm run build` writes the site to `out/`.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
