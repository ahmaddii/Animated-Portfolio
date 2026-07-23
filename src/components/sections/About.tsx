import type { RefCallback } from 'react';
import Reveal from '@/components/Reveal';
import ProximityTextWeight from '@/components/ProximityTextWeight';
import Eyebrow from '@/components/Eyebrow';
import { FileText } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/profile';

export default function About({ sectionRef }: { sectionRef: RefCallback<HTMLElement> }) {
  return (
    <section id="about" data-id="about" ref={sectionRef} className="px-6 sm:px-10 py-16" style={{ borderTop: '1px solid var(--border)' }}>
      <Reveal>
        <Eyebrow n="02" />
      </Reveal>
      <Reveal delay={60}>
        <h2 className="font-extrabold mb-6" style={{ fontSize: 'clamp(1.9rem, 4.5vw, 2.8rem)', letterSpacing: '-0.02em' }}>
          <ProximityTextWeight text="About me" />
        </h2>
      </Reveal>
      <Reveal delay={120}>
        <div className="grid lg:grid-cols-[1fr_300px] gap-8 items-start">
          <div>
            <p className="text-[15.5px] leading-relaxed max-w-2xl mb-8" style={{ color: 'var(--muted)' }}>
              Software Engineer with strong AI development skills. I build intelligent applications and scalable solutions with a growing focus on Machine Learning. I'm always looking for the next thing to build and learn from.
            </p>
            <a
              href="https://drive.google.com/file/d/1yxohzLyUh09HKndCTMDfjPXQm1bPH82C/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md text-[13.5px] font-semibold transition-transform hover:-translate-y-0.5"
              style={{ background: 'var(--accent)', color: '#0a0a0a' }}
            >
              <FileText size={15} /> Download Resume
            </a>
          </div>
          <div className="rounded-lg p-5" style={{ border: '1px solid var(--border)', background: 'var(--panel)' }}>
            <div className="text-[11px] font-semibold mb-4" style={{ color: 'var(--accent)' }}>
              PERSONAL INFORMATION
            </div>
            <div className="space-y-3.5">
              {PERSONAL_INFO.map((p) => (
                <div key={p.label} className="flex items-center justify-between text-[13px]">
                  <span style={{ color: 'var(--muted)' }}>{p.label}</span>
                  <span className="font-medium text-right">{p.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
