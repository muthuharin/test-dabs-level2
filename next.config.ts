import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@excalidraw/excalidraw"],
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@radix-ui/react-roving-focus": path.resolve(
        __dirname,
        "node_modules/@radix-ui/react-roving-focus"
      ),
    };
    return config;
  },
};

export default nextConfig;
