import { useEffect, useState } from 'react';

// Section is considered "active" once it crosses the vertical center band of
// the viewport, so the highlighted nav item changes roughly when the section
// title would scroll past the middle of the screen.
const OBSERVER_OPTIONS = { rootMargin: '-45% 0px -50% 0px', threshold: 0 };

export function useScrollSpy(sectionIds) {
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting);
      if (visible.length > 0) {
        setActiveId(visible[0].target.id);
      }
    }, OBSERVER_OPTIONS);

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
