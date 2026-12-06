/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // fully static site: build output goes to /out
  trailingSlash: true, // /menu/ style URLs, works on any static host
  images: { unoptimized: true },
};

export default nextConfig;
