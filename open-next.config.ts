import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Minimal Cloudflare adapter config for the Brampton HR PoC.
// The app serves bundled synthetic data (no database binding required), so the
// default in-memory caching is sufficient for the demo deployment.
export default defineCloudflareConfig();
