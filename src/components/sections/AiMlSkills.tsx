import type { RefCallback } from 'react';
import { BrainCircuit, Database, Terminal, Wrench, Github } from 'lucide-react';
import ProximityTextWeight from '@/components/ProximityTextWeight';
import Reveal from '@/components/Reveal';
import Eyebrow from '@/components/Eyebrow';
import { AI_ML_SKILLS } from '@/data/skills';
import Lottie from 'lottie-react';
import fireAnimationData from '@/assets/fire/Fire_animation.json';

const ICONS = [BrainCircuit, Database, Terminal, Wrench];
const CURRENT_STREAK_DAYS = 46;

export default function AiMlSkills({ sectionRef }: { sectionRef: RefCallback<HTMLElement> }) {
  return (
    <section
      id="ai-ml"
      data-id="ai-ml"
      ref={sectionRef}
      className="px-6 sm:px-10 py-16"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <Reveal>
        <Eyebrow n="04" />
      </Reveal>
      <Reveal delay={60}>
        <h2 className="font-extrabold mb-4" style={{ fontSize: 'clamp(1.9rem, 4.5vw, 2.8rem)', letterSpacing: '-0.02em' }}>
          <ProximityTextWeight text="AI & ML Skills" />
        </h2>
      </Reveal>
      <Reveal delay={100}>
        <p className="text-[14.5px] mb-10 max-w-xl" style={{ color: 'var(--muted)' }}>
          The data science and machine learning toolkit I use alongside my app
          development work.
        </p>
      </Reveal>

      <Reveal delay={150}>
        <div className="grid sm:grid-cols-2 rounded-lg overflow-hidden" style={{ border: '1px solid var(--border)' }}>
          {Object.entries(AI_ML_SKILLS).map(([group, items], i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div
                key={group}
                className="p-6"
                style={{
                  background: 'var(--panel)',
                  borderRight: i % 2 === 0 ? '1px solid var(--border)' : undefined,
                  borderBottom: i < 2 ? '1px solid var(--border)' : undefined,
                }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Icon size={14} style={{ color: 'var(--accent)' }} />
                  <div className="text-[12px] font-semibold" style={{ color: 'var(--accent)' }}>
                    {group}
                  </div>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-[13.5px]" style={{ color: 'var(--text)' }}>
                  {items.map((it) => (
                    <span key={it}>{it}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>

      <Reveal delay={200}>
        <div
          className="mt-10 p-6 sm:p-8 rounded-xl border flex flex-col xl:flex-row gap-8 items-center justify-between transition-colors"
          style={{ background: 'var(--panel)', borderColor: 'var(--border)' }}
        >
          <div className="flex-1 w-full">
            <div className="flex items-center gap-3 mb-3">
              <h3 className="text-[18px] sm:text-[22px] font-extrabold text-white">
                100 Days of ML
              </h3>
              <span
                className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider"
                style={{ background: 'var(--accent)', color: '#0a0a0a' }}
              >
                DAY {CURRENT_STREAK_DAYS}
              </span>
            </div>
            <p className="text-[14px] leading-relaxed max-w-xl mb-6" style={{ color: 'var(--muted)' }}>
              Actively building machine learning models exploring algorithms and sharing code every single day.
            </p>
            <a
              href="https://github.com/ahmaddii/100-Days-of-ML"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-white group-hover:text-[var(--accent)] transition-colors"
            >
              <Github size={16} />
              View Repository
            </a>
          </div>

          {/* GitHub Style 100 Days Grid (20 cols x 5 rows) */}
          <div className="shrink-0">
            <div className="flex items-center gap-1.5 mb-3">
              <Lottie animationData={fireAnimationData} loop={true} className="w-5 h-5 -mt-0.5" />
              <span className="text-[11px] font-semibold tracking-wider text-white">CURRENT STREAK</span>
              <span className="text-[11px] font-medium ml-0.5" style={{ color: 'var(--muted)' }}>{CURRENT_STREAK_DAYS} / 100</span>
            </div>
            <div className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-1 sm:gap-1.5">
              {Array.from({ length: 100 }).map((_, i) => {
                const isCompleted = i < CURRENT_STREAK_DAYS;
                // Exact GitHub green shades
                const githubGreens = ['#0e4429', '#006d32', '#26a641', '#39d353'];
                const color = isCompleted ? githubGreens[(i * 7 + 3) % 4] : '#161b22';
                
                return (
                  <div
                    key={i}
                    className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-[2px]"
                    style={{
                      backgroundColor: color,
                    }}
                    title={isCompleted ? `Day ${i + 1} Completed` : `Day ${i + 1} Upcoming`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
