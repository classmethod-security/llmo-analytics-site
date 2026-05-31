import type { NextConfig } from "next";

// Static export — marketing site has no auth / no server state.
// Amplify serves the resulting `out/` directory as plain static files,
// dodging the SSR runtime tax.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
