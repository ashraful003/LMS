const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // Always re-render dynamic pages on navigation, so progress and the module steps
    // (completed screen → module overview → lesson) are never served from a stale client cache.
    staleTimes: { dynamic: 0 },
  },
};

export default nextConfig;
