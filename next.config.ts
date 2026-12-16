
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,

  serverExternalPackages: ['pdfkit'],

  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
};

export default nextConfig;
