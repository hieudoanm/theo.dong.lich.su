import type { NextConfig } from 'next';

const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const BASE_PATH: string =
  process.env.BASE_PATH ?? (IS_PRODUCTION ? '/theo.dong.lich.su' : '');

const nextConfig: NextConfig = {
  trailingSlash: true,
  reactCompiler: true,
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ['127.0.0.1'],
  basePath: BASE_PATH,
  assetPrefix: BASE_PATH || undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: BASE_PATH,
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },
};

export default nextConfig;
