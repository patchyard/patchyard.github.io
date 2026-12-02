import type { WallDisplay, WallFont, WallLayout, WallTheme } from "@kindwall/shared";
import { renderWall } from "../../vendor/kindwall/widget/render";
import { defaultDisplay, demoWall, sampleCustomCss } from "../data/kindwall-sample";

const LAYOUTS: readonly WallLayout[] = ["grid", "masonry", "carousel", "list", "spotlight"];
const THEMES: readonly WallTheme[] = ["light", "dark", "auto"];
const FONTS: readonly WallFont[] = ["inherit", "system", "serif", "mono"];

function pick<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
  return allowed.includes(value as T) ? (value as T) : fallback;
}

/** Reads the demo's controls into wall settings. Anything unexpected falls back to the default. */
export function readDisplay(form: HTMLFormElement): WallDisplay {
  const data = new FormData(form);
  const layout = pick(data.get("layout"), LAYOUTS, defaultDisplay.layout);
  const accent = String(data.get("accent") ?? "");
  return {
    ...defaultDisplay,
    layout,
    theme: pick(data.get("theme"), THEMES, defaultDisplay.theme),
    font: pick(data.get("font"), FONTS, defaultDisplay.font),
    accentColor: /^#[0-9a-f]{6}$/i.test(accent) ? accent : defaultDisplay.accentColor,
    // Carousel and spotlight move on by themselves, as they would on a real site. The widget
    // keeps them still for visitors who ask for reduced motion.
    autoplaySeconds: layout === "carousel" || layout === "spotlight" ? 7 : 0,
    customCss: data.get("css") === "on" ? sampleCustomCss : "",
  };
}

/**
 * Wires up the demo: every change to the controls re-renders the wall with the real widget.
 * `root` contains the form, the stage and the wall's host element.
 */
export function initDemo(root: HTMLElement): void {
  const form = root.querySelector<HTMLFormElement>("[data-demo-controls]");
  const stage = root.querySelector<HTMLElement>("[data-demo-stage]");
  const host = root.querySelector<HTMLElement>("[data-demo-wall]");
  const cssPreview = root.querySelector<HTMLElement>("[data-demo-css]");
  if (!form || !stage || !host) return;

  const render = () => {
    const display = readDisplay(form);
    stage.dataset.theme = display.theme;
    if (cssPreview) cssPreview.hidden = !display.customCss;
    renderWall(host, demoWall(display));
  };

  form.addEventListener("change", render);
  form.addEventListener("submit", (event) => event.preventDefault());
  root.dataset.ready = "true";
  render();
}
