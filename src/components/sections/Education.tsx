import type { RefCallback } from 'react';
import { Calendar, GraduationCap } from 'lucide-react';
import ProximityTextWeight from '@/components/ProximityTextWeight';
import Reveal from '@/components/Reveal';
import Eyebrow from '@/components/Eyebrow';
import { EDUCATION_POINTS } from '@/data/profile';

export default function Education({ sectionRef }: { sectionRef: RefCallback<HTMLElement> }) {
  return (
    <section
      id="education"
      data-id="education"
      ref={sectionRef}
      className="px-6 sm:px-10 py-16"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <Reveal>
        <Eyebrow n="03" />
      </Reveal>
      <Reveal delay={60}>
        <h2 className="font-extrabold mb-4" style={{ fontSize: 'clamp(1.9rem, 4.5vw, 2.8rem)', letterSpacing: '-0.02em' }}>
          <ProximityTextWeight text="Education" />
        </h2>
      </Reveal>
      <Reveal delay={100}>
        <p className="text-[14.5px] mb-10 max-w-xl" style={{ color: 'var(--muted)' }}>
          Currently pursuing my degree while building real projects on the side.
        </p>
      </Reveal>

      <Reveal delay={150}>
        <div className="rounded-lg p-6" style={{ border: '1px solid var(--border)', background: 'var(--panel)' }}>
          <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
            <div className="flex items-start gap-3">
              <div
                className="shrink-0 w-10 h-10 rounded-md flex items-center justify-center"
                style={{ background: 'var(--accent-dim)', color: 'var(--accent)' }}
              >
                <GraduationCap size={18} />
              </div>
              <div>
                <div className="font-semibold text-[16px] mb-1">Bachelor of Science in Software Engineering</div>
                <div className="text-[13px]" style={{ color: 'var(--muted)' }}>
                  Szabist University Islamabad
                </div>
              </div>
            </div>
            <span
              className="flex items-center gap-1.5 text-[12px] px-3 py-1.5 rounded-md shrink-0"
              style={{ border: '1px solid var(--border)', color: 'var(--muted)' }}
            >
              <Calendar size={12} /> 2023 — 2027
            </span>
          </div>
          <ul className="space-y-2.5 mt-5" style={{ borderTop: '1px solid var(--border)', paddingTop: '1.1rem' }}>
            {EDUCATION_POINTS.map((line) => (
              <li key={line} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                <span className="mt-2 w-1 h-1 rounded-full shrink-0" style={{ background: 'var(--accent)' }} />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
