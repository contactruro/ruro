import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // The two service-approach pages now live on the Process page.
  async redirects() {
    return [
      { source: "/personal-websites", destination: "/process#personal", permanent: true },
      { source: "/commercial-websites", destination: "/process#commercial", permanent: true },
      { source: "/landing", destination: "/", permanent: true },
      { source: "/business", destination: "/process#commercial", permanent: true },
    ];
  },
  // The film frames never change under the same name, so browsers and the CDN can keep them for a year.
  async headers() {
    return [
      { source: "/frames/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      // The enquiry endpoint is not a page: keep it out of search results.
      { source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
  experimental: {
    optimizePackageImports: ["@phosphor-icons/react"],
  },
};

export default nextConfig;
