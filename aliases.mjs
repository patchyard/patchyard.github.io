// The vendored Kindwall widget imports "@kindwall/shared"; point it at the vendored copy.
import { fileURLToPath } from "node:url";

const vendored = (path) => fileURLToPath(new URL(`./vendor/kindwall/${path}`, import.meta.url));

export const kindwallAliases = [
  { find: /^@kindwall\/shared\/constants$/, replacement: vendored("shared/constants.ts") },
  { find: /^@kindwall\/shared$/, replacement: vendored("shared/index.ts") },
];
