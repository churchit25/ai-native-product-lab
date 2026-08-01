import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@product-lab/ui"],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Product-Lab-Project", value: "test-app" }],
      },
    ];
  },
};

export default nextConfig;
