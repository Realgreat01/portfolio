/**
 * Adds `.reveal-in` when elements with `.reveal` scroll into view.
 * Pair with the `.reveal` / `.reveal-in` styles in index.vue.
 */
export function useRevealOnScroll() {
  onMounted(() => {
    const targets = document.querySelectorAll<HTMLElement>(".reveal");
    if (!targets.length) return;

    // Respect reduced motion: show everything immediately.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      targets.forEach((el) => el.classList.add("reveal-in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );

    targets.forEach((el) => observer.observe(el));
    onBeforeUnmount(() => observer.disconnect());
  });
}