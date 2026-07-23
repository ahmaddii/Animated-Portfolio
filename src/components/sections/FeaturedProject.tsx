import { ArrowUpRight, ExternalLink } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { FEATURED_PROJECT } from '@/data/projects';
import type { FeaturedProjectData } from '@/types';

interface FeaturedProjectProps {
  onOpenCaseStudy: (project: FeaturedProjectData) => void;
}

export default function FeaturedProject({ onOpenCaseStudy }: FeaturedProjectProps) {
  const p = FEATURED_PROJECT;

  const techTags = p.techStack?.length
    ? p.techStack
    : ['TYPESCRIPT', 'AI', 'SQA', 'SAAS', 'REACT', 'NODE.JS'];

  return (
    <Reveal>
      <section className="px-6 sm:px-10 py-12" style={{ borderBottom: '1px solid var(--border)' }}>
        {/* Card Shell matching reference screenshot */}
        <div data-scroll-card className="rounded-2xl border border-[var(--border)] bg-[#0d0d0d] overflow-hidden shadow-2xl">
          {/* Top Tech Ticker Bar */}
          <div className="flex items-center gap-3 px-6 py-3 border-b border-white/10 overflow-x-auto scrollbar-thin text-[11px] font-mono text-zinc-400 tracking-wider">
            <span className="text-[var(--accent)] font-semibold">{p.index}</span>
            <span>/</span>
            {techTags.map((tech, i) => (
              <span key={tech} className="flex items-center gap-3 whitespace-nowrap">
                <span>{tech.toUpperCase()}</span>
                {i < techTags.length - 1 && <span className="text-zinc-600">/</span>}
              </span>
            ))}
          </div>

          <div className="p-6 sm:p-10 grid lg:grid-cols-[1fr_1.25fr] gap-10 items-center">
            {/* Left Content */}
            <div>
              <div className="flex items-center gap-2 text-[12px] font-semibold tracking-wider mb-4" style={{ color: 'var(--accent)' }}>
                <span>FEATURED PROJECT</span>
                <span>·</span>
                <span className="text-zinc-400 font-normal">{p.tags}</span>
              </div>
              <h2 className="font-extrabold leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', letterSpacing: '-0.02em' }}>
                {p.title}
              </h2>
              <p className="text-[15px] leading-relaxed mb-8 text-zinc-400 max-w-md">
                {p.desc}
              </p>
              <div className="flex items-center gap-3 flex-wrap">
                <button
                  onClick={() => onOpenCaseStudy(p)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-[13px] font-bold transition-all hover:scale-105"
                  style={{ background: 'var(--accent)', color: '#0a0a0a' }}
                >
                  Case study <ArrowUpRight size={14} />
                </button>
                <a
                  href={p.links?.visit || '#'}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-[13px] font-medium border border-white/15 text-zinc-300 hover:text-white hover:border-white/30 transition-all"
                >
                  Visit site <ExternalLink size={13} />
                </a>
                <a
                  href={p.links?.demo || '#'}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-[13px] font-medium text-zinc-400 hover:text-white transition-colors"
                >
                  Live demo <ExternalLink size={13} />
                </a>
              </div>
            </div>

            {/* Right Glowing Lime Canvas + Mockup Frame */}
            <div data-scroll-media className="relative rounded-2xl p-6 sm:p-8 overflow-hidden flex items-center justify-center bg-[#090909] border border-white/10 min-h-[300px]">
              {/* Lime Accent Organic Glow Shapes */}
              <div
                className="absolute -bottom-12 -left-12 w-52 h-52 rounded-full pointer-events-none blur-2xl opacity-90"
                style={{ background: 'var(--accent)' }}
              />
              <div
                className="absolute -top-14 -right-14 w-48 h-48 rounded-3xl pointer-events-none blur-2xl opacity-80 rotate-45"
                style={{ background: 'var(--accent)' }}
              />

              {/* Glowing Inner Dark Mockup Frame */}
              <div
                className="relative w-full rounded-xl overflow-hidden z-10 transition-transform duration-300 hover:scale-[1.02]"
                style={{
                  border: '1.5px solid rgba(205, 250, 63, 0.4)',
                  boxShadow: '0 0 35px rgba(205, 250, 63, 0.25), 0 20px 40px rgba(0,0,0,0.8)',
                  background: '#0a0a0a',
                }}
              >
                {p.image && (
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-auto block"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
