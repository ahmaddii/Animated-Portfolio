import type { RefCallback } from 'react';
import ProximityTextWeight from '@/components/ProximityTextWeight';
import Reveal from '@/components/Reveal';
import Eyebrow from '@/components/Eyebrow';
import { STACK } from '@/data/skills';

export default function Stack({ sectionRef }: { sectionRef: RefCallback<HTMLElement> }) {
  return (
    <section id="stack" data-id="stack" ref={sectionRef} className="px-6 sm:px-10 py-16" style={{ borderTop: '1px solid var(--border)' }}>
      <Reveal>
        <Eyebrow n="07" />
      </Reveal>
      <Reveal delay={60}>
        <h2 className="font-extrabold mb-4" style={{ fontSize: 'clamp(1.9rem, 4.5vw, 2.8rem)', letterSpacing: '-0.02em' }}>
          <ProximityTextWeight text="Stack" />
        </h2>
      </Reveal>
      <Reveal delay={100}>
        <p className="text-[14.5px] mb-10 max-w-xl" style={{ color: 'var(--muted)' }}>
          The Tools I Reach For When Building Web and Mobile apps.
        </p>
      </Reveal>

      <Reveal delay={150}>
        <div className="grid sm:grid-cols-2 rounded-lg overflow-hidden" style={{ border: '1px solid var(--border)' }}>
          {Object.entries(STACK).map(([group, items], i) => (
            <div
              key={group}
              className="p-6"
              style={{
                background: 'var(--panel)',
                borderRight: i % 2 === 0 ? '1px solid var(--border)' : undefined,
                borderBottom: i < 2 ? '1px solid var(--border)' : undefined,
              }}
            >
              <div className="text-[12px] font-semibold mb-3" style={{ color: 'var(--accent)' }}>
                {group}
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-[13.5px]" style={{ color: 'var(--text)' }}>
                {items.map((it) => (
                  <span key={it}>{it}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
