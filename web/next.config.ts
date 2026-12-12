import type { NextConfig } from "next";

// Static export: the site is plain HTML/CSS/JS and can be served by any static host (Netlify).
// Dynamic features (the contact form) talk to the separate Go service in ../api.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
