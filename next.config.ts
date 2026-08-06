import type { NextConfig } from "next";

// On the Cloudflare Workers build we serve the pre-optimized WebP files directly
// (no /_next/image), which avoids the metered Cloudflare Images binding. Local and
// Vercel builds keep full next/image optimization.
const isCloudflare = process.env.CF_DEPLOY === "1";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: isCloudflare,
  },
  poweredByHeader: false,
  async headers() {
    return [
      {
        // Long-cache the immutable, fingerprinted local imagery.
        source: "/img/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
