// @ts-check
import { defineConfig } from "astro/config";
import { kindwallAliases } from "./aliases.mjs";

export default defineConfig({
  site: "https://patchyard.github.io",
  trailingSlash: "always",
  build: { format: "directory" },
  devToolbar: { enabled: false },
  vite: {
    resolve: { alias: kindwallAliases },
  },
});
