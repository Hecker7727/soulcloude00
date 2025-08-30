export default {
  async fetch(request, env) {
    // Serve static assets from the built Vite site in ./dist
    // The [assets] binding in wrangler.toml exposes an ASSETS fetcher.
    // SPA fallback behavior is handled by wrangler.toml (not_found_handling = "single-page-application").
    try {
      return await env.ASSETS.fetch(request);
    } catch (err) {
      return new Response("Static asset handler error", { status: 500 });
    }
  },
};
