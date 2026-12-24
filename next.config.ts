import type { NextConfig } from "next";
import { routeAdvisories } from "./lib/advisoryRouting";
import { getAdvisories } from "./lib/asesorias";

const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];

const nextConfig: NextConfig = {
  experimental: {
    // With one root layout per language, `not-found.tsx` has no document to render in.
    globalNotFound: true,
    // Vercel restores `.next/cache`. Turbopack then compiles the previous
    // deployment's globals.css, so new handwritten rules never ship.
    turbopackFileSystemCacheForBuild: false,
  },
  // A stray lockfile in the home directory makes Next infer the wrong root.
  turbopack: { root: __dirname },
  outputFileTracingRoot: __dirname,
  async redirects() {
    return [
      ...routeAdvisories(getAdvisories()).redirects,
      // The English tree is internal. Its public address is `?lang=en`.
      { source: "/en", destination: "/?lang=en", permanent: false },
      { source: "/en/:path+", destination: "/:path+?lang=en", permanent: false },
    ];
  },
  async rewrites() {
    const has = [{ type: "query" as const, key: "lang", value: "en" }];
    return {
      beforeFiles: ["/", "/portafolio", "/asesorias"].map((source) => ({
        source,
        has,
        destination: source === "/" ? "/en" : `/en${source}`,
      })),
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      { source: "/material", headers: noindex },
      { source: "/material/:path*", headers: noindex },
    ];
  },
};

export default nextConfig;
