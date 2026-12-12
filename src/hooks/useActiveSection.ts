import { useEffect, useState } from 'react';

/**
 * Tracks the currently visible section ID for navigation highlighting.
 * Combines IntersectionObserver with a scroll-position fallback at top/bottom.
 */
export function useActiveSection(sectionIds: string[], defaultId = 'home'): string {
  const [activeId, setActiveId] = useState<string>(defaultId);

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 120) {
        setActiveId(defaultId);
        return;
      }

      const viewportMid = scrollY + window.innerHeight * 0.35;
      let current = defaultId;

      for (const el of elements) {
        if (el.offsetTop <= viewportMid) {
          current = el.id;
        }
      }

      // If scrolled near the very bottom, activate the last nav section
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40) {
        current = elements[elements.length - 1].id;
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds, defaultId]);

  return activeId;
}
