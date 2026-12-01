import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/emirates/dubai",
  trailingSlash: false,
  images: { unoptimized: true }
};

export default nextConfig;
