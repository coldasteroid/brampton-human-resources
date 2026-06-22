import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  // Required by the OpenNext Cloudflare adapter (we run `next build --webpack`
  // ourselves, so we must request the standalone output explicitly).
  output: "standalone",
};

export default nextConfig;

// Enables Cloudflare bindings (env vars / secrets) when running `next dev`.
// No-op for the production build.
initOpenNextCloudflareForDev();
