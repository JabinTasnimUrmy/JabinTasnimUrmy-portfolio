import type { NextConfig } from "next";

// Static export: the site is plain HTML/CSS/JS, served by Netlify.
// The contact form sends messages from the browser (see components/Contact.tsx).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
