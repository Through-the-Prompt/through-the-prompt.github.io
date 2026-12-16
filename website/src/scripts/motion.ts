
// [data-reveal]: the Reveal component. .reveal-row: rows in lists, which
// stagger by their --stagger index (see EntryList and the home topics).
const revealElements = document.querySelectorAll<HTMLElement>(
    "[data-reveal], .reveal-row"
);

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

if (prefersReducedMotion.matches) {
    revealElements.forEach((element) => {
        element.classList.add("is-visible");
    });
} else {
    const observer = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                const element = entry.target as HTMLElement;
                element.classList.add("is-visible");

                if (element.dataset.revealOnce !== "false") {
                    observer.unobserve(element);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px",
        }
    );

    revealElements.forEach((element) => {
        observer.observe(element);
    });
}
