import { useEffect, useRef, useState, type MutableRefObject } from 'react';

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>(ids[0]);
  const refs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = (entry.target as HTMLElement).dataset.id;
            if (id) setActive(id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    Object.values(refs.current).forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids]);

  return { active, refs } as {
    active: string;
    refs: MutableRefObject<Record<string, HTMLElement | null>>;
  };
}
