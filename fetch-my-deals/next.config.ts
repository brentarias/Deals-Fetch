import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.hownd.com',
        port: '',
        pathname: '/images/**',
      },
    ],
  },
};

export default nextConfig;
