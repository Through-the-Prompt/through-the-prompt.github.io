/**
 * Copy buttons for the Terminal, CodeBlock and Prompt components.
 *
 * A button with [data-copy] copies the text of the <template> inside its
 * component (`[data-copy-source]`), so what's copied is exactly the clean
 * text: commands without "$" prompts or output, code without line numbers.
 * One delegated listener covers every button on the page.
 */

const RESET_AFTER = 2000;

async function writeClipboard(text: string) {
    if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
    }
    // Fallback for older browsers and non-secure origins.
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    if (!ok) throw new Error("Copy failed");
}

document.addEventListener("click", async (event) => {
    const button = (event.target as Element | null)?.closest<HTMLButtonElement>("button[data-copy]");
    if (!button) return;

    const root = button.closest("[data-copy-root]");
    const source = root?.querySelector<HTMLTemplateElement>("template[data-copy-source]");
    const status = root?.querySelector<HTMLElement>("[data-copy-status]");
    const label = button.querySelector<HTMLElement>("[data-copy-label]");
    if (!source || !label) return;

    const text = source.content.textContent ?? "";
    const idle = button.dataset.copyIdle ?? "Copy";

    try {
        await writeClipboard(text);
        button.dataset.state = "copied";
        label.textContent = "Copied";
        if (status) status.textContent = "Copied to clipboard";
    } catch {
        button.dataset.state = "failed";
        label.textContent = "Couldn't copy";
        if (status) status.textContent = "Couldn't copy. Select the text and copy it by hand.";
    }

    window.clearTimeout(Number(button.dataset.timer));
    button.dataset.timer = String(
        window.setTimeout(() => {
            delete button.dataset.state;
            label.textContent = idle;
            if (status) status.textContent = "";
        }, RESET_AFTER),
    );
});
