import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Update `site` if you attach a custom domain (e.g. https://aidevops.opscrew.dev)
// or move this repository to another GitHub organization.
export default defineConfig({
  site: "https://opscrew-hub.github.io",
  trailingSlash: "always",
  compressHTML: true,
  integrations: [
    sitemap({
      changefreq: "weekly",
      priority: 0.8,
      lastmod: new Date(),
    }),
  ],
  build: {
    inlineStylesheets: "auto",
  },
});
