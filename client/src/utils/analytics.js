import { useEffect } from "react";

// Clicks are tracked with data-umami-event attributes on the elements themselves.
// Umami is missing when an ad blocker removes it, so every call must be optional.
const track = (event, data) => window.umami?.track(event, data);

const DWELL_MS = 1000;

// Reports a section once per page load, after it has stayed in the upper part of the
// screen for a second. The delay skips sections the menu only scrolls past.
export const useSectionView = (ref, section) => {
  useEffect(() => {
    let timer;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (!entry.isIntersecting) return;
        timer = setTimeout(() => {
          observer.disconnect();
          track("section_view", { section });
        }, DWELL_MS);
      },
      { rootMargin: "-30% 0px -70% 0px" }
    );
    observer.observe(ref.current);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [ref, section]);
};
