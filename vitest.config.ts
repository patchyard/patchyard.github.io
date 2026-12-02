import { defineConfig } from "vitest/config";
import { kindwallAliases } from "./aliases.mjs";

export default defineConfig({
  resolve: { alias: kindwallAliases },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.ts", "scripts/**/*.test.ts"],
  },
});
