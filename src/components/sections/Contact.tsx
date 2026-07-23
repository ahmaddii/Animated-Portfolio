import type { RefCallback } from 'react';
import ProximityTextWeight from '@/components/ProximityTextWeight';
import { ArrowUpRight, Mail } from 'lucide-react';
import Reveal from '@/components/Reveal';
import Eyebrow from '@/components/Eyebrow';
import { CONTACT_LINKS } from '@/data/skills';

export default function Contact({ sectionRef }: { sectionRef: RefCallback<HTMLElement> }) {
  return (
    <section id="contact" data-id="contact" ref={sectionRef} className="px-6 sm:px-10 py-16" style={{ borderTop: '1px solid var(--border)' }}>
      <Reveal>
        <Eyebrow n="08" />
      </Reveal>
      <Reveal delay={60}>
        <h2 className="font-extrabold mb-4" style={{ fontSize: 'clamp(1.9rem, 4.5vw, 2.8rem)', letterSpacing: '-0.02em' }}>
          <ProximityTextWeight text="Let's build something" />
        </h2>
      </Reveal>
      <Reveal delay={100}>
        <p className="text-[14.5px] mb-10 max-w-xl" style={{ color: 'var(--muted)' }}>
          Open to internships, freelance work, and collaborations. Reach out
          through whichever channel works best for you.
        </p>
      </Reveal>

      <Reveal delay={150}>
        <div className="grid sm:grid-cols-2 rounded-lg overflow-hidden mb-8" style={{ border: '1px solid var(--border)' }}>
          {CONTACT_LINKS.map((c, i) => (
            <a
              key={c.label}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group card-hover flex items-center justify-between px-6 py-5"
              style={{
                background: 'var(--panel)',
                borderRight: i % 2 === 0 ? '1px solid var(--border)' : undefined,
                borderBottom: i < CONTACT_LINKS.length - 2 ? '1px solid var(--border)' : undefined,
              }}
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 shrink-0 text-zinc-300 group-hover:text-white group-hover:bg-white/10 transition-colors">
                  <c.icon size={18} />
                </div>
                <div>
                  <div className="text-[11px] mb-1" style={{ color: 'var(--muted)' }}>
                    {c.label}
                  </div>
                  <div className="text-[14.5px] font-semibold text-zinc-200 group-hover:text-white transition-colors">{c.value}</div>
                </div>
              </div>
              <ArrowUpRight size={16} className="link-arrow" style={{ color: 'var(--muted)' }} />
            </a>
          ))}
        </div>
      </Reveal>

      <Reveal delay={200}>
        <a
          href="mailto:malikahmad6666666@gmail.com"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-md text-[13.5px] font-semibold"
          style={{ background: 'var(--accent)', color: '#0a0a0a' }}
        >
          <Mail size={15} /> Start a conversation
        </a>
      </Reveal>
    </section>
  );
}
