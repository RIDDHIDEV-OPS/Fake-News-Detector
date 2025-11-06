import type {NextConfig} from 'next';
import { config } from 'dotenv';

// Load environment variables from .env.local (preferred) or env.txt (fallback)
config({ path: './.env.local' });
config({ path: './env.txt' });

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // Webpack configuration (only for non-Turbopack builds)
  ...(process.env.NODE_ENV === 'production' && {
    webpack: (config, { isServer }) => {
      // Handle webpack compatibility issues with Genkit
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };

      // Ignore specific modules that cause webpack warnings
      config.externals = config.externals || [];
      if (isServer) {
        config.externals.push({
          '@opentelemetry/exporter-jaeger': 'commonjs @opentelemetry/exporter-jaeger',
          '@genkit-ai/firebase': 'commonjs @genkit-ai/firebase',
        });
      }

      // Suppress webpack warnings for specific modules
      config.ignoreWarnings = [
        /Module not found: Can't resolve '@opentelemetry\/exporter-jaeger'/,
        /Module not found: Can't resolve '@genkit-ai\/firebase'/,
        /require\.extensions is not supported by webpack/,
      ];

      return config;
    },
  }),
};

export default nextConfig;
