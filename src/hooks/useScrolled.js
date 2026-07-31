import { useEffect, useState } from "react";

/**
 * Returns `true` once the page has been scrolled past `threshold` pixels.
 * Used by the navbar to switch between transparent and solid states.
 */
export default function useScrolled(threshold = 40) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}
