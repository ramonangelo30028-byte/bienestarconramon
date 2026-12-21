/** @type {import('next').NextConfig} */
const nextConfig = { images: { unoptimized: true }, ...(process.env.EXPORT ? { output: 'export' } : {}) };
export default nextConfig;
