import type { RefCallback } from 'react';
import ProximityTextWeight from '@/components/ProximityTextWeight';
import Reveal from '@/components/Reveal';
import Eyebrow from '@/components/Eyebrow';

const ACHIEVEMENTS = [
  {
    title: 'LinkedIn achievement post',
    src: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7404212707954003968?collapsed=1',
    width: 504,
    height: 628,
  },
  {
    title: 'LinkedIn achievement post',
    src: 'https://www.linkedin.com/embed/feed/update/urn:li:share:7483821372108967936?collapsed=1',
    width: 504,
    height: 670,
  },
  {
    title: 'LinkedIn achievement post',
    src: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7317763163817500673?collapsed=1',
    width: 504,
    height: 628,
  },
  {
    title: 'LinkedIn achievement post',
    src: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7495807695808221184?collapsed=1',
    width: 504,
    height: 628,
  },
];

export default function Expertise({ sectionRef }: { sectionRef: RefCallback<HTMLElement> }) {
  return (
    <section
      id="expertise"
      data-id="expertise"
      ref={sectionRef}
      className="px-6 sm:px-10 py-16"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <Reveal>
        <Eyebrow n="06" />
      </Reveal>
      <Reveal delay={60}>
        <h2 className="font-extrabold mb-4" style={{ fontSize: 'clamp(1.9rem, 4.5vw, 2.8rem)', letterSpacing: '-0.02em' }}>
          <ProximityTextWeight text="Achievements" />
        </h2>
      </Reveal>
      <Reveal delay={100}>
        <p className="text-[15px] leading-relaxed mb-10 max-w-2xl" style={{ color: 'var(--muted)' }}>
          Highlights Recognitions and Public Updates from my Work.
        </p>
      </Reveal>

      <Reveal delay={150}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {ACHIEVEMENTS.map((achievement) => (
            <div
              key={achievement.src}
              className="w-full justify-self-center rounded-[12px] p-2 overflow-hidden border border-white/10 bg-white/5 shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all duration-300 hover:scale-[1.02] hover:bg-white/10 hover:shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:border-white/20"
            >
              <div className="rounded-[8px] overflow-hidden" style={{ filter: 'brightness(0.85) contrast(1.05)' }}>
                <svg viewBox={`0 0 ${achievement.width} ${achievement.height}`} className="w-full h-auto block opacity-90 hover:opacity-100 transition-opacity duration-300">
                  <foreignObject width={achievement.width} height={achievement.height}>
                    <iframe
                      src={achievement.src}
                      title={achievement.title}
                      width={achievement.width}
                      height={achievement.height}
                      className="border-none m-0 p-0 block"
                      frameBorder="0"
                      allowFullScreen
                    />
                  </foreignObject>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
