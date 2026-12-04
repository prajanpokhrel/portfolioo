import { useEffect, useState } from "react";

function getInitialScrolled(threshold: number): boolean {
  if (typeof window === "undefined") return false;
  return window.scrollY > threshold;
}

/** True once the page has been scrolled past `threshold` pixels. */
export function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(() => getInitialScrolled(threshold));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}
