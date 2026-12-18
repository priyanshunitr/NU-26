import type { NextConfig } from "next";

const webUrl = process.env.NEXT_PUBLIC_WEB_URL ?? "http://localhost:3000";

const nextConfig: NextConfig = {
  transpilePackages: ["@repo/ui", "@repo/shared-types"],
  async redirects() {
    return [
      {
        source: "/dev",
        destination: `${webUrl}/playground`,
        permanent: false,
      },
      {
        source: "/web",
        destination: webUrl,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
