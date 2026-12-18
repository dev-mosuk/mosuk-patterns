import dotenv from 'dotenv';
import type { NextConfig } from 'next';
import path from 'path';

function loadAppEnv(): void {
  dotenv.config({ path: path.join(process.cwd(), '.env.production') });

  if (process.env.NODE_ENV === 'production') {
    return;
  }

  dotenv.config({
    path: path.join(process.cwd(), '.env.development'),
    override: true,
  });
}

loadAppEnv();

const nextMcpDist = path.resolve(process.cwd(), '../packages/next.js-mcp/dist');
const nestMcpDist = path.resolve(process.cwd(), '../packages/nest.js-mcp/dist');

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(process.cwd(), '..'),
    resolveAlias: {
      '@mosuk/next.js-mcp': nextMcpDist,
      '@mosuk/nest.js-mcp': nestMcpDist,
    },
  },
  webpack: (config: {
    resolve?: { alias?: Record<string, string | false | string[]> };
  }) => {
    config.resolve = config.resolve ?? {};
    config.resolve.alias = {
      ...config.resolve.alias,
      '@mosuk/next.js-mcp': nextMcpDist,
      '@mosuk/nest.js-mcp': nestMcpDist,
    };

    return config;
  },

  env: {
    NEXT_PUBLIC_APP_NAME: process.env.APP_NAME,
    NEXT_PUBLIC_APP_DOMAIN: process.env.APP_DOMAIN,
    NEXT_PUBLIC_APP_URL: process.env.APP_URL,
    NEXT_PUBLIC_SERVICE_NAME: process.env.SERVICE_NAME,
    NEXT_PUBLIC_SERVICE_DOMAIN: process.env.SERVICE_DOMAIN,
    NEXT_PUBLIC_SERVICE_URL: process.env.SERVICE_URL,
    NEXT_PUBLIC_SERVICE_PORT: process.env.SERVICE_PORT,
  },

  allowedDevOrigins: [process.env.SERVICE_URL].filter(Boolean) as string[],

  images: {
    unoptimized: process.env.NODE_ENV === 'development',
  },

  serverExternalPackages: [
    '@mosuk/next.js-mcp',
    '@mosuk/nest.js-mcp',
    '@modelcontextprotocol/sdk',
  ],
};

export default nextConfig;
