import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export type TextSegment = {
  text: string;
  className?: string;
  style?: React.CSSProperties;
};

export default function ProximityTextWeight({
  text,
  segments,
  baseWeight = 500,
  hoverWeight = 900,
  radius = 180,
}: {
  text?: string;
  segments?: TextSegment[];
  baseWeight?: number;
  hoverWeight?: number;
  radius?: number;
}) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const boundsCache = useRef<{ cx: number; cy: number }[]>([]);

  const actualSegments = segments || (text ? [{ text }] : []);

  // Update bounds cache
  const updateBounds = () => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    
    boundsCache.current = charRefs.current.map((el) => {
      if (!el) return { cx: 0, cy: 0 };
      const rect = el.getBoundingClientRect();
      // Calculate center relative to the container
      return {
        cx: rect.left - containerRect.left + rect.width / 2,
        cy: rect.top - containerRect.top + rect.height / 2,
      };
    });
  };

  useEffect(() => {
    updateBounds();
    window.addEventListener('resize', updateBounds);
    return () => window.removeEventListener('resize', updateBounds);
  }, [actualSegments]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - containerRect.left;
    const mouseY = e.clientY - containerRect.top;

    charRefs.current.forEach((char, i) => {
      if (!char) return;
      const bounds = boundsCache.current[i];
      if (!bounds) return;

      const dist = Math.hypot(mouseX - bounds.cx, mouseY - bounds.cy);

      if (dist < radius) {
        const mappedWeight = gsap.utils.mapRange(0, radius, hoverWeight, baseWeight, dist);
        char.style.fontWeight = mappedWeight.toString();
        char.style.fontVariationSettings = `"wght" ${mappedWeight}`;
      } else {
        char.style.fontWeight = baseWeight.toString();
        char.style.fontVariationSettings = `"wght" ${baseWeight}`;
      }
    });
  };

  const handleMouseLeave = () => {
    charRefs.current.forEach((char) => {
      if (!char) return;
      char.style.fontWeight = baseWeight.toString();
      char.style.fontVariationSettings = `"wght" ${baseWeight}`;
    });
  };

  let globalCharIndex = 0;

  return (
    <span
      ref={containerRef}
      onMouseEnter={updateBounds}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative cursor-default"
      style={{ display: 'inline' }}
    >
      {actualSegments.map((segment, segIdx) => {
        const words = segment.text.split(' ');
        return (
          <span
            key={`seg-${segIdx}`}
            className={segment.className}
            style={segment.style}
          >
            {words.map((word, wIdx) => {
              const isLastWord = wIdx === words.length - 1;
              return (
                <span key={`w-${wIdx}`} style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
                  {word.split('').map((char, cIdx) => {
                    const currentIndex = globalCharIndex++;
                    return (
                      <span
                        key={`c-${cIdx}`}
                        ref={(el) => (charRefs.current[currentIndex] = el)}
                        style={{
                          fontWeight: baseWeight,
                          fontVariationSettings: `"wght" ${baseWeight}`,
                          display: 'inline-block',
                          willChange: 'font-weight, font-variation-settings',
                          transition: 'font-weight 0.1s ease-out, font-variation-settings 0.1s ease-out',
                        }}
                      >
                        {char}
                      </span>
                    );
                  })}
                  {!isLastWord && (
                    <span style={{ display: 'inline-block' }}>&nbsp;</span>
                  )}
                </span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}
