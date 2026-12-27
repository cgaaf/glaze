// The docs site on Cloudflare: `pnpm deploy:docs` builds dist/docs and uploads it as an assets-only Worker
// (no server code, so it runs on the free plan). Read by the `cf` CLI; a plain object, so the repo needs no
// `cf` dependency to hold it. Cloudflare is connected to this repository: it runs `pnpm deploy:docs` for a push to
// main, and `pnpm preview:docs`, which leaves the live site alone, for a push to any other branch.
export default {
  worker: {
    name: "glaze-ui-docs",
    compatibilityDate: "2026-11-18",
    domains: ["glaze-ui.dev"],
    // A preview has no address without it.
    previewUrls: true,
  },
};
