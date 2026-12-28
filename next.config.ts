
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true, // Required for static export
    qualities: [75, 80, 85],
  },
  // Add if you're using basePath (if your site is in a subdirectory)
  // basePath: '/your-repo-name',
};

export default nextConfig;
