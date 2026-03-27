/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api-ptc.phenikaax.com",
        pathname: "/uploads/**",
      },
    ],
  },
};

export default nextConfig;
