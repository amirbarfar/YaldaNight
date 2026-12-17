import type Lenis from "lenis";

export function scrollToElementById(
  elementId: string,
  lenis?: Lenis | null,
  duration = 1.2
): void {
  const target = document.getElementById(elementId);
  if (!target) return;

  if (lenis) {
    lenis.scrollTo(target, { duration });
  } else {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function scrollToTop(lenis?: Lenis | null, duration = 1.3): void {
  if (lenis) {
    lenis.scrollTo(0, { duration });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}
