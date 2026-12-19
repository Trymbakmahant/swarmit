import { useEffect, useRef, useState } from "react";
export function useChapters() {
  const main = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  function go(index: number) {
    main.current?.children[index]?.scrollIntoView({ block: "start" });
  }

  useEffect(() => {
    const deck = main.current;
    if (!deck) return;
    const sections = Array.from(deck.children);
    // Track the section crossing the center, even when it exceeds the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(sections.indexOf(entry.target));
        }
      },
      { root: deck, rootMargin: "-45% 0px -45% 0px" },
    );
    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function navigate(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey
      )
        return;
      if (
        event.target instanceof Element &&
        event.target.closest(
          '[role="dialog"],input,textarea,select,[contenteditable]',
        )
      )
        return;
      const step =
        event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
      if (step) {
        event.preventDefault();
        go(active + step);
      }
    }
    window.addEventListener("keydown", navigate);
    return () => window.removeEventListener("keydown", navigate);
  }, [active]);
  return { main, active, go };
}
