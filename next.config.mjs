/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    isrMemoryCacheSize: 100 * 1000 * 1000, // 100MB
  },
}

export default nextConfig
