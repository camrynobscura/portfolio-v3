import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [25, 50, 75, 100],
  },
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
