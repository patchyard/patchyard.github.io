// Checks the built site in dist/ before it ships:
//   - nothing is loaded from another server (scripts, styles, images, fonts, frames, media),
//     so the site stays free of trackers and third-party requests;
//   - every link to a page on this site points at a page that exists.
// Links to other sites (<a href="https://…">) are fine; they only load when someone clicks.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const ownHost = "patchyard.github.io";

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const files = walk(dist);
const problems = [];

const isForeign = (url) => {
  if (!/^(https?:)?\/\//i.test(url)) return false;
  try {
    return new URL(url, `https://${ownHost}/`).host !== ownHost;
  } catch {
    return true;
  }
};

const pageExists = (path) => {
  const clean = decodeURI(path.split(/[?#]/)[0]);
  const candidates = clean.endsWith("/")
    ? [join(dist, clean, "index.html")]
    : [join(dist, clean), join(dist, clean, "index.html"), join(dist, `${clean}.html`)];
  return candidates.some((file) => {
    try {
      return statSync(file).isFile();
    } catch {
      return false;
    }
  });
};

for (const file of files) {
  const name = relative(dist, file);
  if (file.endsWith(".html")) {
    const html = readFileSync(file, "utf8");
    // Anything that makes the browser fetch on load.
    const loaders =
      /<(script|img|iframe|source|video|audio|embed|object|track)\b[^>]*?\s(?:src|data|poster)=["']([^"']+)["']/gi;
    for (const [, tag, url] of html.matchAll(loaders)) {
      if (isForeign(url)) problems.push(`${name}: <${tag}> loads ${url}`);
    }
    for (const [tag] of html.matchAll(/<link\b[^>]*>/gi)) {
      const rel = /\srel=["']([^"']+)["']/i.exec(tag)?.[1] ?? "";
      const href = /\shref=["']([^"']+)["']/i.exec(tag)?.[1] ?? "";
      if (rel !== "canonical" && isForeign(href))
        problems.push(`${name}: <link rel="${rel}"> loads ${href}`);
    }
    for (const [, url] of html.matchAll(/url\(\s*["']?([^"')]+)/gi)) {
      if (isForeign(url)) problems.push(`${name}: inline style loads ${url}`);
    }
    // Links within the site.
    for (const [, href] of html.matchAll(/<a\b[^>]*?\shref=["']([^"']+)["']/gi)) {
      if (href.startsWith("/") && !href.startsWith("//") && !pageExists(href)) {
        problems.push(`${name}: link to ${href}, which isn't a page on this site`);
      }
    }
  } else if (file.endsWith(".css")) {
    const css = readFileSync(file, "utf8");
    for (const [, url] of css.matchAll(/(?:url\(|@import\s+)\s*["']?([^"')\s;]+)/gi)) {
      if (isForeign(url)) problems.push(`${name}: loads ${url}`);
    }
  }
}

if (problems.length) {
  console.error(`dist/ check failed:\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.info(`dist/ check passed: ${files.length} files, nothing loaded from other servers.`);
