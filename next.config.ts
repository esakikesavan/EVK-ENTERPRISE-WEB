import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "xosjkuhjkrhlgekwyqt.supabase.co",
      },
    ],
  },
};

export default nextConfig;