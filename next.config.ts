import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is plain files in out/, served by GitHub Pages.
  output: "export",
  // The default image optimizer needs a server.
  images: { unoptimized: true },
};

export default nextConfig;
