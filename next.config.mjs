/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'inkeep.com',
      },
      { protocol: 'https', hostname: 'inkeep.com' },
    ],
  },
}

export default nextConfig
