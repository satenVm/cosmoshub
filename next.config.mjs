/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'apod.nasa.gov' },
      { protocol: 'https', hostname: '*.nasa.gov' },
      { protocol: 'http', hostname: 'apod.nasa.gov' },
    ],
  },
};

export default nextConfig;
