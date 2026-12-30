import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://iamfabri.com",
  base: "/latitudes",
  trailingSlash: "always",
  devToolbar: { enabled: false },
  // Keeps media queries in the min/max-width form that older phone browsers understand.
  vite: { build: { cssTarget: ["chrome87", "edge88", "firefox78", "safari14"] } },
});
