import { beforeEach, describe, expect, it } from "vitest";
import { sampleCustomCss, sampleTestimonials } from "../data/kindwall-sample";
import { initDemo, readDisplay } from "./kindwall-demo";

function radios(name: string, values: string[], checked: string): string {
  return values
    .map(
      (value) =>
        `<input type="radio" name="${name}" value="${value}"${value === checked ? " checked" : ""}>`,
    )
    .join("");
}

function setUp(): HTMLElement {
  document.body.innerHTML = `
    <div data-demo>
      <form data-demo-controls>
        ${radios("layout", ["grid", "masonry", "carousel", "list", "spotlight"], "masonry")}
        ${radios("theme", ["light", "dark", "auto"], "light")}
        ${radios("accent", ["#5b3fd6", "#c2255c"], "#5b3fd6")}
        ${radios("font", ["inherit", "system", "serif", "mono"], "inherit")}
        <input type="checkbox" name="css">
      </form>
      <div data-demo-stage><div data-demo-wall></div></div>
      <pre data-demo-css hidden></pre>
    </div>`;
  return document.querySelector<HTMLElement>("[data-demo]")!;
}

function choose(name: string, value: string): void {
  const input = document.querySelector<HTMLInputElement>(
    `input[name="${name}"][value="${value}"]`,
  )!;
  input.checked = true;
  input.dispatchEvent(new Event("change", { bubbles: true }));
}

const wall = () => document.querySelector<HTMLElement>("[data-demo-wall]")!.shadowRoot!;

describe("Kindwall demo wall", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  it("draws every sample testimonial with the real widget", () => {
    initDemo(setUp());
    expect(wall().querySelectorAll(".kw-card")).toHaveLength(sampleTestimonials.length);
    expect(wall().querySelector(".kw-items")?.getAttribute("data-layout")).toBe("masonry");
  });

  it("redraws when the layout changes", () => {
    initDemo(setUp());
    choose("layout", "carousel");
    expect(wall().querySelector(".kw-carousel")).not.toBeNull();
    choose("layout", "spotlight");
    expect(wall().querySelector(".kw-spotlight")).not.toBeNull();
  });

  it("applies the theme to the wall and the stage behind it", () => {
    const root = setUp();
    initDemo(root);
    choose("theme", "dark");
    expect(wall().querySelector(".kw-root")?.getAttribute("data-theme")).toBe("dark");
    expect(root.querySelector<HTMLElement>("[data-demo-stage]")?.dataset.theme).toBe("dark");
  });

  it("shows the custom CSS only while it is switched on", () => {
    const root = setUp();
    initDemo(root);
    const form = root.querySelector<HTMLFormElement>("[data-demo-controls]")!;
    const preview = root.querySelector<HTMLElement>("[data-demo-css]")!;
    expect(readDisplay(form).customCss).toBe("");
    const css = form.querySelector<HTMLInputElement>('input[name="css"]')!;
    css.checked = true;
    css.dispatchEvent(new Event("change", { bubbles: true }));
    expect(readDisplay(form).customCss).toBe(sampleCustomCss);
    expect(preview.hidden).toBe(false);
  });

  it("ignores values the controls shouldn't be able to send", () => {
    const form = setUp().querySelector<HTMLFormElement>("[data-demo-controls]")!;
    const accent = form.querySelector<HTMLInputElement>('input[name="accent"]')!;
    accent.value = "red; background: url(https://example.com)";
    expect(readDisplay(form).accentColor).toBe("#5b3fd6");
  });

  it("keeps the sample testimonials free of photos and links, so the demo loads nothing", () => {
    for (const t of sampleTestimonials) {
      expect(t.avatarUrl).toBeNull();
      expect(t.video).toBeNull();
      expect(t.authorUrl).toBeNull();
      expect(t.sourceUrl).toBeNull();
    }
  });
});
