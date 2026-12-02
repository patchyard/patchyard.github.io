// @vitest-environment node
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { isExternal, products } from "./products";

const pages = fileURLToPath(new URL("../pages/", import.meta.url));

describe("products", () => {
  it("have unique slugs", () => {
    const slugs = products.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("link to a page on this site that exists, or to a full https address", () => {
    for (const product of products) {
      if (isExternal(product.page)) {
        expect(product.page).toMatch(/^https:\/\//);
      } else {
        expect(product.page).toBe(`/${product.slug}/`);
        expect(existsSync(`${pages}${product.slug}/index.astro`)).toBe(true);
      }
    }
  });

  it("have patch colours as hex values", () => {
    for (const { patch } of products) {
      for (const colour of Object.values(patch)) expect(colour).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });
});
