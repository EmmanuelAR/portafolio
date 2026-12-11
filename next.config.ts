import type { NextConfig } from "next";
import { routeAdvisories } from "./lib/advisoryRouting";
import { getAdvisories } from "./lib/asesorias";

const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];

const nextConfig: NextConfig = {
  // A stray lockfile in the home directory makes Next infer the wrong root.
  turbopack: { root: __dirname },
  outputFileTracingRoot: __dirname,
  async redirects() {
    return routeAdvisories(getAdvisories()).redirects;
  },
  async headers() {
    return [
      { source: "/material", headers: noindex },
      { source: "/material/:path*", headers: noindex },
    ];
  },
};

export default nextConfig;
