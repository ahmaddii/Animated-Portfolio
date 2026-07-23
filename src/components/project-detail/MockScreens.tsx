import type { ReactNode } from 'react';
import { CheckCircle2, Play } from 'lucide-react';
import type { Project, FeaturedProjectData } from '@/types';

type AnyProject = Project | FeaturedProjectData;

interface MockChromeProps {
  project: AnyProject;
  children: ReactNode;
  navLinks?: string[];
}

export function MockChrome({ project, children, navLinks = ['Home', 'Explore', 'Features', 'Pricing'] }: MockChromeProps) {
  const accent = project.accent || '#D5E330';
  return (
    <div className="rounded-lg overflow-hidden" style={{ background: '#0d0d0d', border: '1px solid var(--border)' }}>
      <div
        className="flex items-center gap-4 px-4 py-2.5"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', background: '#0a0a0a' }}
      >
        <span
          className="w-4 h-4 rounded"
          style={{ background: accent, clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
        />
        <div className="hidden sm:flex items-center gap-4">
          {navLinks.map((l) => (
            <span key={l} className="text-[10px]" style={{ color: 'var(--muted)' }}>
              {l}
            </span>
          ))}
        </div>
        <span className="ml-auto flex items-center gap-2">
          <span
            className="text-[9px] px-2 py-0.5 rounded-full"
            style={{ background: 'rgba(255,255,255,0.08)', color: 'var(--muted)' }}
          >
            Credits 125
          </span>
          <span
            className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold"
            style={{ background: accent, color: '#0a0a0a' }}
          >
            U
          </span>
        </span>
      </div>
      {children}
    </div>
  );
}

export function ScreenHero({ project }: { project: AnyProject }) {
  const accent = project.accent || '#D5E330';
  const fp = project as Partial<FeaturedProjectData>;
  return (
    <MockChrome project={project}>
      <div className="p-6 sm:p-8 grid sm:grid-cols-[1.2fr_1fr] gap-6 items-center" style={{ background: project.gradient }}>
        <div>
          <span
            className="inline-block text-[9px] font-semibold px-2 py-1 rounded-full mb-4"
            style={{ background: accent, color: '#0a0a0a' }}
          >
            {fp.badge || 'New'}
          </span>
          <div className="font-extrabold text-[22px] sm:text-[26px] leading-tight mb-3">
            {fp.mockHeadline1 || project.title}
            <br />
            <span style={{ color: accent }}>{fp.mockHeadline2 || 'Built to perform.'}</span>
          </div>
          <p className="text-[12px] leading-relaxed mb-4 max-w-[260px]" style={{ color: 'var(--muted)' }}>
            {fp.mockDesc || project.desc}
          </p>
          <div className="flex gap-2">
            <span className="text-[11px] font-semibold px-3 py-2 rounded-md" style={{ background: accent, color: '#0a0a0a' }}>
              {fp.ctaPrimary || 'Get Started'}
            </span>
            <span
              className="flex items-center gap-1 text-[11px] font-medium px-3 py-2 rounded-md"
              style={{ border: '1px solid rgba(255,255,255,0.15)' }}
            >
              <Play size={9} fill="currentColor" /> {fp.ctaSecondary || 'Watch Demo'}
            </span>
          </div>
        </div>
        <div
          className="rounded-lg overflow-hidden relative group cursor-pointer"
          style={{ border: '1px solid rgba(255,255,255,0.1)', aspectRatio: '4/3' }}
        >
          {project.image ? (
            <div className="w-full h-full relative">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center transition-colors group-hover:bg-black/20">
                <span className="w-10 h-10 rounded-full flex items-center justify-center bg-white/90 shadow-lg group-hover:scale-110 transition-transform">
                  <Play size={16} fill="#0a0a0a" color="#0a0a0a" />
                </span>
              </div>
              <div className="absolute bottom-2 right-2 bg-black/60 px-2 py-0.5 rounded text-[8px] font-semibold text-white tracking-wider">
                AI DEMO
              </div>
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center" style={{ background: 'linear-gradient(160deg,#222,#0a0a0a)' }}>
              <span className="w-10 h-10 rounded-full flex items-center justify-center bg-white/90">
                <Play size={16} fill="#0a0a0a" color="#0a0a0a" />
              </span>
            </div>
          )}
        </div>
      </div>
    </MockChrome>
  );
}

export function ScreenFeature({ project }: { project: AnyProject }) {
  const accent = project.accent || '#D5E330';
  const items = (project.features?.length
    ? project.features
    : ['Placeholder capability one', 'Placeholder capability two', 'Placeholder capability three', 'Placeholder capability four']
  ).slice(0, 4);
  return (
    <div className="rounded-lg overflow-hidden p-5" style={{ background: project.gradient, border: '1px solid var(--border)' }}>
      <div className="font-extrabold text-[18px] leading-tight mb-1">Built for scale.</div>
      <div className="font-extrabold text-[18px] leading-tight mb-4" style={{ color: accent }}>
        Grow faster.
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-5">
        {items.map((f) => (
          <div key={f} className="flex items-center gap-1.5 text-[10.5px]" style={{ color: 'var(--text)' }}>
            <CheckCircle2 size={11} style={{ color: accent }} />
            <span className="truncate">{f.split(' — ')[0]}</span>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <span className="text-[10.5px] font-semibold px-3 py-1.5 rounded-md" style={{ background: accent, color: '#0a0a0a' }}>
          Start free today
        </span>
        <span className="text-[10.5px] font-medium px-3 py-1.5 rounded-md" style={{ border: '1px solid rgba(255,255,255,0.15)' }}>
          View pricing
        </span>
      </div>
    </div>
  );
}

export function ScreenPricing({ project }: { project: AnyProject }) {
  const accent = project.accent || '#D5E330';
  const tiers = [
    { name: 'Essential', price: '$7' },
    { name: 'Starter', price: '$19' },
    { name: 'Creator', price: '$49', featured: true },
    { name: 'Pro', price: '$99' },
  ];
  return (
    <div className="rounded-lg overflow-hidden p-5" style={{ background: '#0d0d0d', border: '1px solid var(--border)' }}>
      <div className="text-center mb-4">
        <div className="font-extrabold text-[17px] mb-1">Pricing</div>
        <div className="text-[10px]" style={{ color: 'var(--muted)' }}>
          Start free, scale as you grow
        </div>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {tiers.map((t) => (
          <div
            key={t.name}
            className="rounded-md p-2.5"
            style={{
              border: t.featured ? `1px solid ${accent}` : '1px solid var(--border)',
              background: t.featured ? 'rgba(205,250,63,0.06)' : 'transparent',
            }}
          >
            <div className="text-[9px] mb-1" style={{ color: 'var(--muted)' }}>
              {t.name}
            </div>
            <div className="font-extrabold text-[13px] mb-2">{t.price}</div>
            <div className="space-y-1">
              {[1, 2].map((n) => (
                <div key={n} className="h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ScreenWorkflow({ project }: { project: AnyProject }) {
  const accent = project.accent || '#D5E330';
  return (
    <div className="rounded-lg overflow-hidden p-5" style={{ background: '#0d0d0d', border: '1px solid var(--border)' }}>
      <div className="font-extrabold text-[15px] mb-4">How it works</div>
      <div className="space-y-2.5 mb-4">
        {['Upload your input', 'We process it automatically', 'Get production-ready output'].map((step, i) => (
          <div key={step} className="flex items-center gap-2.5 rounded-md px-3 py-2" style={{ background: 'rgba(255,255,255,0.03)' }}>
            <span
              className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold shrink-0"
              style={{ background: accent, color: '#0a0a0a' }}
            >
              {i + 1}
            </span>
            <span className="text-[10.5px]" style={{ color: 'var(--text)' }}>
              {step}
            </span>
          </div>
        ))}
      </div>
      <span className="inline-block text-[10.5px] font-semibold px-3 py-1.5 rounded-md" style={{ background: accent, color: '#0a0a0a' }}>
        See how it works
      </span>
    </div>
  );
}

export function ScreenGallery({ project }: { project: AnyProject }) {
  const accent = project.accent || '#D5E330';
  const tools = ['Tool One', 'Tool Two', 'Tool Three'];
  return (
    <div className="rounded-lg overflow-hidden p-5" style={{ background: '#0d0d0d', border: '1px solid var(--border)' }}>
      <div className="font-extrabold text-[15px] mb-4">Explore the studio</div>
      <div className="grid grid-cols-3 gap-2.5">
        {tools.map((t) => (
          <div key={t} className="rounded-md overflow-hidden" style={{ border: '1px solid var(--border)' }}>
            <div className="aspect-square" style={{ background: `linear-gradient(160deg, ${accent}22, #101010)` }} />
            <div className="px-2 py-1.5">
              <div className="text-[9px] font-semibold truncate">{t}</div>
              <div className="text-[8px]" style={{ color: accent }}>
                Try now →
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export const SCREEN_RENDERERS = [ScreenHero, ScreenFeature, ScreenPricing, ScreenWorkflow, ScreenGallery];
