import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Default in-memory config — the site is almost entirely static, so no R2/KV
// incremental cache override is needed for this demo deploy.
export default defineCloudflareConfig({});
