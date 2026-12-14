import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve the static noir notebook at the clean /notesbogen URL
  async rewrites() {
    return [
      { source: "/notesbogen", destination: "/notesbogen/index.html" },
      { source: "/redaktionen/:path*", destination: "/redaktoeren/:path*" },
      { source: "/editor/:path*", destination: "/redaktoeren/:path*" },
    ];
  },
  // Permanent consolidation of legacy /products demo route to /shop
  async redirects() {
    return [
      {
        source: "/products",
        destination: "/shop",
        permanent: true,
      },
    ];
  },
  // Enforce noindex on non-public / admin / static unlinked routes without modifying lov.md assets
  async headers() {
    return [
      {
        source: "/notesbogen",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/notesbogen/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/admin/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/dashboard",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
};

export default nextConfig;
