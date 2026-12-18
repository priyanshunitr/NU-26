import type { NextConfig } from "next";

const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL ?? "http://localhost:3001";

const nextConfig: NextConfig = {
  transpilePackages: ["@repo/ui", "@repo/shared-types"],
  async redirects() {
    return [
      {
        source: "/dev",
        destination: "/playground",
        permanent: false,
      },
      {
        source: "/admin",
        destination: adminUrl,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
