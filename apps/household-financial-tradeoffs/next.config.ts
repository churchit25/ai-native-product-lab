import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@product-lab/ui"],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Product-Lab-Project",
            value: "household-financial-tradeoffs",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
