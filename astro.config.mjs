// Astro config: static build; the base path comes from the publishing step (BASE_URL is used in components).
import { defineConfig } from "astro/config";

export default defineConfig({
  build: { inlineStylesheets: "auto" },
  compressHTML: true,
});
