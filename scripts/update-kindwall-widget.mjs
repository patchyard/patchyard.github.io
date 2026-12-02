// Copies the Kindwall widget's renderer, and the shared types it needs, from a Kindwall checkout
// into vendor/kindwall, so the demo wall on /kindwall/ is drawn by the code that ships in embed.js.
//
//   node scripts/update-kindwall-widget.mjs ../kindwall
//
// The files are copied unchanged. vendor/kindwall/README.md records the commit they came from.
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const source = process.argv[2];
if (!source) {
  console.error("Usage: node scripts/update-kindwall-widget.mjs <path to a Kindwall checkout>");
  process.exit(1);
}

const from = resolve(source);
const to = join(dirname(fileURLToPath(import.meta.url)), "..", "vendor", "kindwall");
const files = [
  ["packages/widget/src/render.ts", "widget/render.ts"],
  ["packages/widget/src/styles.ts", "widget/styles.ts"],
  ["packages/shared/src/constants.ts", "shared/constants.ts"],
  ["packages/shared/src/types.ts", "shared/types.ts"],
];

for (const [src] of files) {
  if (!existsSync(join(from, src))) {
    console.error(`${join(from, src)} is missing. Is ${from} a Kindwall checkout?`);
    process.exit(1);
  }
}

for (const [src, dest] of files) {
  mkdirSync(dirname(join(to, dest)), { recursive: true });
  copyFileSync(join(from, src), join(to, dest));
}

// The widget imports "@kindwall/shared"; this stands in for that package's entry point.
writeFileSync(
  join(to, "shared", "index.ts"),
  `export * from "./constants";\nexport type * from "./types";\n`,
);

const git = (...args) => execFileSync("git", ["-C", from, ...args], { encoding: "utf8" }).trim();
const commit = git("rev-parse", "HEAD");
const date = git("log", "-1", "--format=%cs");
const dirty = git("status", "--porcelain", "--", ...files.map(([src]) => src)) !== "";

writeFileSync(
  join(to, "README.md"),
  `# Kindwall widget (vendored)

These files are copied unchanged from [patchyard/kindwall](https://github.com/patchyard/kindwall)
so the demo wall on \`/kindwall/\` is drawn by the same renderer that ships in Kindwall's
\`embed.js\`. Kindwall is licensed under the Apache License 2.0.

- Commit: [\`${commit.slice(0, 7)}\`](https://github.com/patchyard/kindwall/commit/${commit})${dirty ? " plus uncommitted changes" : ""}
- Date: ${date}

| Here                  | In Kindwall                        |
| --------------------- | ---------------------------------- |
| \`widget/render.ts\`    | \`packages/widget/src/render.ts\`    |
| \`widget/styles.ts\`    | \`packages/widget/src/styles.ts\`    |
| \`shared/constants.ts\` | \`packages/shared/src/constants.ts\` |
| \`shared/types.ts\`     | \`packages/shared/src/types.ts\`     |

\`shared/index.ts\` is written by the script and stands in for \`@kindwall/shared\`.

Don't edit these files here. To update them, run this from the repository root:

\`\`\`bash
pnpm kindwall:widget ../kindwall
\`\`\`
`,
);

console.info(`Copied ${files.length} files from ${from} at ${commit.slice(0, 7)}.`);
