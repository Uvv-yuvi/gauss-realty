import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'huggingface.co' },
    ],
  },
  // Next.js 16 uses Turbopack by default
  turbopack: {},
};

export default nextConfig;
