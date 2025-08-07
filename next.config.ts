import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack(config) {
    // Configure SVG handling
    config.module.rules.push({
      test: /\.svg$/,
      issuer: /\.[jt]sx?$/,
      use: [{ loader: '@svgr/webpack', options: { icon: true, typescript: true } }],
    });

    return config;
  },
};

export default nextConfig;
