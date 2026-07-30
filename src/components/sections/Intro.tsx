import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import ProximityTextWeight from '@/components/ProximityTextWeight';
import { STATS, BADGES, PERSONAL_INFO } from '@/data/profile';
import NameMorph from '@/components/NameMorph';
import { useSound } from '@/context/SoundContext';
import type { RefCallback } from 'react';

interface IntroProps {
  sectionRef: RefCallback<HTMLElement>;
  onNavigate: (id: string) => void;
}

export default function Intro({ sectionRef, onNavigate }: IntroProps) {
  const { playClick } = useSound();

  return (
    <section id="intro" data-id="intro" ref={sectionRef} className="px-6 sm:px-10 pt-4 sm:pt-12 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full mb-6 gap-4 relative z-50">
        <Reveal>
          <div
            className="flex items-center gap-2 flex-wrap text-[11px] tracking-[0.15em] font-medium"
            style={{ color: 'var(--muted)' }}
          >
            <span style={{ color: 'var(--accent)' }}>01</span>
            <span>|</span>
            <span>SOFTWARE ENGINEER</span>
            <span>/</span>
            <span>ISLAMABAD, PAKISTAN</span>
          </div>
        </Reveal>

        <Reveal delay={40} className="relative z-50">
          <NameMorph />
        </Reveal>
      </div>

      <Reveal delay={80}>
        <h1
          className="font-extrabold leading-[1.05] mb-6"
          style={{ fontSize: 'clamp(2.1rem, 5.5vw, 3.6rem)', letterSpacing: '-0.02em' }}
        >
          <ProximityTextWeight
            segments={[
              { text: 'Building ' },
              { text: 'AI powered', style: { color: 'var(--accent)' } },
              { text: ' solutions.' },
            ]}
          />
        </h1>
      </Reveal>

      <Reveal delay={140}>
        <div className="grid lg:grid-cols-[1fr_260px] gap-8 items-start mb-10">
          <div>
            <p className="text-[15.5px] sm:text-[16px] leading-relaxed mb-6 max-w-xl" style={{ color: 'var(--muted)' }}>
              Software Engineer with strong AI development Skills. I build intelligent applications and scalable solutions with a growing focus on Machine Learning.
            </p>
            <div className="space-y-4 max-w-xl">
              <p className="text-[14.5px] leading-relaxed">
                <span className="font-semibold">Always learning</span> — Deepening my
                skills in AI machine learning and app development.
              </p>
              <p className="text-[14.5px] leading-relaxed">
                <span className="font-semibold">Community-minded</span> — Active in
                Tech Communities and taking on Leadership Roles.
              </p>
            </div>
          </div>

          <div className="rounded-lg p-4" style={{ border: '1px solid var(--border)', background: 'var(--panel)' }}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] tracking-wide font-medium" style={{ color: 'var(--accent)' }}>
                QUICK FACTS
              </span>
            </div>
            <div className="space-y-2.5">
              {PERSONAL_INFO.map((p) => (
                <div key={p.label} className="flex items-center justify-between text-[12.5px]">
                  <span style={{ color: 'var(--muted)' }}>{p.label}</span>
                  <span className="font-medium">{p.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={200}>
        <div
          className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-6 pb-8 justify-between"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {BADGES.map((b, i) => (
              <span key={b.label} className="flex items-center gap-4">
                <span className="flex items-center text-[12.5px]" style={{ color: 'var(--text)' }}>
                  {b.label}
                </span>
                {i < BADGES.length - 1 && <span style={{ color: 'var(--muted)' }}>|</span>}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                playClick();
                onNavigate('projects');
              }}
              className="group inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md text-[13px] font-semibold"
              style={{ background: 'var(--accent)', color: '#0a0a0a' }}
            >
              View work <ArrowUpRight size={14} className="link-arrow" />
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                playClick();
                onNavigate('contact');
              }}
              className="text-[13px] font-medium"
              style={{ color: 'var(--muted)' }}
            >
              Get in touch
            </a>
          </div>
        </div>
      </Reveal>

      <Reveal delay={260}>
        <div className="grid grid-cols-2 sm:grid-cols-4 rounded-lg overflow-hidden" style={{ border: '1px solid var(--border)' }}>
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className="px-5 py-6"
              style={{
                background: 'var(--panel)',
                borderRight: i !== STATS.length - 1 ? '1px solid var(--border)' : undefined,
              }}
            >
              <div className="font-extrabold text-[24px] sm:text-[28px] mb-1">
                <ProximityTextWeight text={s.value} baseWeight={800} hoverWeight={900} />
              </div>
              <div className="text-[10.5px] tracking-wider" style={{ color: 'var(--muted)' }}>
                <ProximityTextWeight text={s.label} baseWeight={500} hoverWeight={900} />
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
