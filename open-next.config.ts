// Disable R2 cache to avoid permission issues
import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default defineCloudflareConfig({
	// No incrementalCache - will use default in-memory cache
});
