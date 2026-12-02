/**
 * Copy buttons: `<button data-copy="id-of-element">` copies that element's text (or the button's
 * `data-copy-text`, when the element shows more than should be copied, like shell prompts) and
 * says so in the button's status element (`[data-copy-status]`), which screen readers announce.
 */
export function initCopyButtons(scope: ParentNode = document): void {
  for (const button of scope.querySelectorAll<HTMLButtonElement>("button[data-copy]")) {
    const target = document.getElementById(button.dataset.copy ?? "");
    const status = button.querySelector<HTMLElement>("[data-copy-status]");
    if (!target || !status) continue;
    const idle = status.textContent ?? "Copy";
    let timer = 0;
    button.hidden = false;
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(
          button.dataset.copyText ?? (target.textContent ?? "").trim(),
        );
        status.textContent = "Copied";
      } catch {
        status.textContent = "Select and copy";
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => (status.textContent = idle), 2000);
    });
  }
}
