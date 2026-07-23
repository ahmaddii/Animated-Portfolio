import { useEffect, type RefCallback } from 'react';
import { ExternalLink } from 'lucide-react';
import Reveal from '@/components/Reveal';
import Eyebrow from '@/components/Eyebrow';
import ProximityTextWeight from '@/components/ProximityTextWeight';
import { PROJECTS } from '@/data/projects';
import type { Project } from '@/types';

interface ProjectsProps {
  sectionRef: RefCallback<HTMLElement>
  onOpenCaseStudy: (project: Project) => void;
}

export default function Projects({ sectionRef, onOpenCaseStudy }: ProjectsProps) {
  /* ── Scroll-driven laser line ── */
  useEffect(() => {
    const fill = document.getElementById('project-timeline-fill');
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-project-node]'));
    if (!fill) return;

    let alive = true;
    let rafId = 0;
    let currentPct = 0;

    const tick = () => {
      if (!alive) return;
      const rail = document.getElementById('project-timeline-rail');
      if (!rail) return;

      const railRect = rail.getBoundingClientRect();
      const wh = window.innerHeight;
      const start = wh * 0.34;
      const end = wh * 0.72;
      const p = Math.min(Math.max((end - railRect.top) / (railRect.height + end - start), 0), 1);
      const targetPct = p * 100;
      currentPct += (targetPct - currentPct) * 0.16;

      fill.style.height = `${currentPct}%`;

      nodes.forEach((node) => {
        const nodeRect = node.getBoundingClientRect();
        const active = nodeRect.top < wh * 0.55;
        node.style.transform = active ? 'translateX(-50%) scale(1.05)' : 'translateX(-50%) scale(1)';
        node.style.background = active ? 'var(--accent)' : '#0a0a0a';
        node.style.boxShadow = active
          ? '0 0 0 5px rgba(205,250,63,0.10), 0 0 16px rgba(205,250,63,0.38)'
          : '0 0 0 1px rgba(205,250,63,0.28)';
      });

      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      alive = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      id="projects"
      data-id="projects"
      ref={sectionRef}
      className="relative px-6 sm:px-10 py-16"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      {/* ── Laser timeline ── */}
      {/* ── Content ── */}
      <div className="mx-auto max-w-[1080px]">
        <Reveal>
          <Eyebrow n="05" />
        </Reveal>
        <Reveal delay={60}>
          <h2
            className="font-extrabold mb-4"
            style={{
              fontSize: 'clamp(1.9rem, 4.5vw, 2.8rem)',
              letterSpacing: '-0.02em',
            }}
          >
            <ProximityTextWeight text="Selected work" />
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="text-[14px] mb-8 max-w-xl" style={{ color: 'var(--muted)' }}>
            Personal builds coursework and hackathon projects.
          </p>
        </Reveal>

        <div className="relative mt-10 grid grid-cols-1 sm:grid-cols-[28px_1fr] gap-4 sm:gap-6">
          <div id="project-timeline-rail" className="relative hidden sm:block">
            <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/[0.07]" />
            <div
              id="project-timeline-fill"
              className="absolute left-1/2 top-0 w-px -translate-x-1/2 bg-[var(--accent)]"
              style={{ height: '0%', opacity: 0.45, boxShadow: '0 0 5px rgba(205,250,63,0.16)' }}
            />
          </div>

          <div className="space-y-10">
            {PROJECTS.map((p, idx) => (
              <Reveal key={p.n} delay={idx * 100}>
                <div className="relative rounded-[10px] border border-white/10 bg-[#0c0c0c]/45 px-5 py-5 transition-colors hover:border-white/15 hover:bg-white/[0.02] sm:px-6 sm:py-5">
                  {/* ── Dot on line — accent with glow ── */}
                  <div
                    data-project-node
                    className="absolute z-20 hidden sm:block rounded-full transition-[transform,background,box-shadow] duration-300 ease-out"
                    style={{
                      width: '8px',
                      height: '8px',
                      left: '-40px',
                      top: '31px',
                      transform: 'translateX(-50%)',
                      background: '#0a0a0a',
                      border: '1.5px solid var(--accent)',
                      boxShadow: '0 0 0 1px rgba(205,250,63,0.28)',
                    }}
                  />

                  <div className="grid lg:grid-cols-[1fr_0.95fr] gap-6 items-start">
                    <Reveal delay={idx * 100 + 80}>
                      <div>
                        <div className="mb-4 flex items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 text-[12px] tracking-wide font-medium mb-1" style={{ color: 'var(--muted)' }}>
                              <span style={{ color: 'var(--accent)' }}>{p.n}</span>
                              <span>·</span>
                              <span>{p.tags}</span>
                            </div>
                            <h3
                              className="font-extrabold text-[22px] sm:text-[24px]"
                              style={{ letterSpacing: '-0.01em' }}
                            >
                              {p.title}
                            </h3>
                          </div>
                          <span className="shrink-0 rounded-md border border-white/10 px-3 py-1.5 text-[11px] font-mono text-zinc-500">
                            {p.status}
                          </span>
                        </div>
                        <h3
                          className="sr-only"
                          style={{ letterSpacing: '-0.01em' }}
                        >
                          {p.title}
                        </h3>
                        <p
                          className="text-[14.5px] leading-relaxed mb-6 max-w-md"
                          style={{ color: 'var(--muted)' }}
                        >
                          {p.desc}
                        </p>
                        <div className="flex items-center gap-3 flex-wrap">
                          <button
                            onClick={() => onOpenCaseStudy(p)}
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md text-[13px] font-semibold"
                            style={{ background: 'var(--panel-2)', border: '1px solid var(--border)' }}
                          >
                            Case study <ExternalLink size={12} />
                          </button>
                          <button
                            className="inline-flex items-center gap-1.5 text-[13px] font-medium"
                            style={{ color: 'var(--muted)' }}
                          >
                            View code <ExternalLink size={12} />
                          </button>
                        </div>
                      </div>
                    </Reveal>

                    <Reveal delay={idx * 100 + 180}>
                      <div
                        data-scroll-card
                        className="group rounded-xl overflow-hidden bg-[#0d0d0d] w-full"
                        style={{ border: '1px solid var(--border)' }}
                      >
                        {p.image ? (
                          <img
                            src={p.image}
                            alt={p.title}
                            className="w-full h-auto block group-hover:scale-[1.01] transition-transform duration-300"
                          />
                        ) : (
                          <div className="relative w-full aspect-video">
                            <div
                              className="absolute inset-0"
                              style={{
                                background: `radial-gradient(circle at 75% 30%, ${p.accent}18, transparent 60%)`,
                              }}
                            />
                            <div
                              className="absolute bottom-5 left-5 right-5 rounded-lg p-4"
                              style={{
                                background: 'rgba(0,0,0,0.55)',
                                border: `1px solid ${p.accent}44`,
                              }}
                            >
                              <div className="text-[13px] font-semibold mb-1">{p.title}</div>
                              <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                                {p.tags}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </Reveal>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
