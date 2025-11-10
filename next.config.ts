import { withSentryConfig } from '@sentry/nextjs';
import type { NextConfig } from 'next';

let nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  experimental: {
    turbopackFileSystemCacheForBuild: true,
    turbopackFileSystemCacheForDev: true,
    typedEnv: true,
  },
};

if (process.env.BUGSINK_SOURCEMAPS === 'true') {
  nextConfig = withSentryConfig(nextConfig, {
    org: 'bugsinkhasnoorgs',
    project: 'ignoredfornow',
    sentryUrl: process.env.BUGSINK_URL,
    authToken: process.env.BUGSINK_AUTH_TOKEN,
    silent: process.env.BUGSINK_SOURCEMAPS_SILENT === 'true',
    reactComponentAnnotation: {
      enabled: true,
    },
    tunnelRoute: '/error-monitor', //doesn't work; ublock origin lite still blocks bugsink
  });
}

export default nextConfig;
