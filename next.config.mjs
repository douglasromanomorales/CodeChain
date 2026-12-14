/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  compress: true,
  async redirects() {
    return [
      {
        source: "/portfolio",
        destination: "https://codechain-technology-codechain.vercel.app",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
