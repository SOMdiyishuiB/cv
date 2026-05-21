/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  distDir: "dist",
  basePath: "/cv",
  assetPrefix: "/cv",
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
