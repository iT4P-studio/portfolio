/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // exifr dynamically loads Node's fs and zlib when parsing local photos.
  serverExternalPackages: ['exifr'],
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'pbs.twimg.com',
      },
    ],
  },
};

export default nextConfig;
