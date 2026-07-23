import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ExternalLink, ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';
import Reveal from '@/components/Reveal';
import {
  ScreenHero,
  ScreenFeature,
  ScreenPricing,
  ScreenWorkflow,
} from './MockScreens';
import type { Project, FeaturedProjectData } from '@/types';

type AnyProject = Project | FeaturedProjectData;

interface ProjectDetailProps {
  project: AnyProject;
  onBack: () => void;
  onContact: () => void;
}

function SingleCard({ project, imageUrl }: { project: AnyProject; imageUrl: string }) {
  return (
    <div className="relative w-full max-w-[540px] ml-auto select-none lg:mt-6">
      <div 
        className="rounded-xl overflow-hidden bg-[#0d0d0d] border border-white/10 flex flex-col hover:scale-[1.02] transition-transform duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
        style={{ transform: 'perspective(1600px) rotateY(-8deg) rotateX(4deg)', transformOrigin: 'right center' }}
      >
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/5 bg-[#0a0a0a] shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500/60" />
          <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
          <span className="w-1.5 h-1.5 rounded-full bg-green-500/60" />
          <span className="ml-2 text-[10px] font-semibold text-zinc-400 truncate">
            {project.title.toLowerCase().replace(/[^a-z0-9]/g, '')}.app
          </span>
        </div>
        <img 
          src={imageUrl} 
          alt={`${project.title} screenshot`} 
          className="w-full h-auto block bg-[#0d0d0d]" 
          style={{ objectFit: 'contain' }}
        />
      </div>
    </div>
  );
}

function StackedCards({ project, images }: { project: AnyProject; images: string[] }) {
  const displayCount = 4;

  const cardsData: { type: 'image' | 'mock'; url?: string; index?: number }[] = [];
  
  if (images.length > 0) {
    // Repeat available images to fill the stack
    for (let i = 0; i < displayCount; i++) {
      cardsData.push({ type: 'image', url: images[i % images.length] });
    }
  } else {
    // If no images at all, fall back to mock UI
    for (let i = 0; i < displayCount; i++) {
      cardsData.push({ type: 'mock', index: i });
    }
  }

  return (
    <div className="relative w-full max-w-[540px] h-[360px] lg:h-[390px] ml-auto select-none opacity-70" style={{ overflow: 'visible' }}>
      {Array.from({ length: displayCount }).map((_, idx) => {
        const dataItem = cardsData[3 - idx] || { type: 'mock', index: idx };

        // Position offsets: Index 0 is Card 4 (backmost), Index 3 is Card 1 (frontmost)
        const targetScale = 0.86 + idx * 0.045;
        const xOffset = (3 - idx) * 26;
        const yOffset = idx * 30;
        const zIndex = (idx + 1) * 10;

        const rotateStyle = 'perspective(1600px) rotateX(7deg)';
        const restingTransform = `${rotateStyle} translate3d(${xOffset}px, ${yOffset}px, ${idx * 12}px) scale(${targetScale})`;
        const liftTransform = `${rotateStyle} translate3d(${xOffset - 10}px, ${yOffset - 76}px, ${idx * 12 + 80}px) scale(${targetScale + 0.06})`;
        
        const style = {
          position: 'absolute',
          top: 0,
          right: 0,
          width: '90%',
          transformOrigin: 'bottom right',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.08)',
          '--base-z': zIndex,
          '--active-z': 80 + idx,
          '--rest-transform': restingTransform,
          '--lift-transform': liftTransform,
          animation: `stack-card-loop 7.2s cubic-bezier(0.16, 1, 0.3, 1) ${(displayCount - 1 - idx) * 1.25}s infinite both`,
        } as React.CSSProperties;

        return (
          <div
            key={idx}
            style={style}
            className="rounded-xl overflow-hidden bg-[#0d0d0d] border border-white/10 flex flex-col"
          >
            {/* Browser Chrome Header */}
            <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/5 bg-[#0a0a0a] shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-green-500/60" />
              <span className="ml-2 text-[10px] font-semibold text-zinc-400 truncate">
                {project.title}
              </span>
            </div>
            
            {/* Image / Mock Content Container */}
            <div className="w-full relative overflow-hidden bg-[#0d0d0d]">
              {dataItem.type === 'image' && dataItem.url ? (
                <img 
                  src={dataItem.url} 
                  alt={`${project.title} screenshot`} 
                  className="w-full h-auto block" 
                  style={{ objectFit: 'contain' }}
                />
              ) : (
                <div 
                  className="w-full aspect-[16/10] p-5 flex flex-col justify-between text-left"
                  style={{ background: project.gradient || 'linear-gradient(135deg, #101010, #0a0a0a)' }}
                >
                  <div 
                    className="absolute -right-20 -bottom-20 w-44 h-44 rounded-full blur-3xl pointer-events-none opacity-20"
                    style={{ background: project.accent || 'var(--accent)' }}
                  />

                  {dataItem.index === 0 && (
                    <div className="flex-1 flex flex-col justify-center gap-1.5 z-10">
                      <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-wider">01 / LANDING</span>
                      <h5 className="font-extrabold text-[14px] leading-tight text-white">
                        {project.title}
                      </h5>
                      <p className="text-[9px] text-zinc-400 max-w-[160px] line-clamp-3">
                        {project.desc}
                      </p>
                    </div>
                  )}

                  {dataItem.index === 1 && (
                    <div className="flex-1 flex flex-col justify-center gap-2 z-10">
                      <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-wider">02 / CORE CAPABILITY</span>
                      <h5 className="font-extrabold text-[12px] leading-tight text-white">Built for performance.</h5>
                      <div className="space-y-1">
                        {project.features.slice(0, 2).map((f, idx) => (
                          <div key={idx} className="flex items-center gap-1 text-[8px] text-zinc-400">
                            <span className="w-1 h-1 rounded-full shrink-0" style={{ background: project.accent || 'var(--accent)' }} />
                            <span className="truncate">{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {dataItem.index === 2 && (
                    <div className="flex-1 flex flex-col justify-center gap-2 z-10">
                      <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-wider">03 / PRICING</span>
                      <h5 className="font-extrabold text-[12px] leading-tight text-white">Start free, scale up.</h5>
                      <div className="grid grid-cols-3 gap-1">
                        {['Basic', 'Pro', 'Enterprise'].map((tier, idx) => (
                          <div key={tier} className="rounded p-1 border border-white/5 bg-black/40 text-center">
                            <div className="text-[7px] text-zinc-500">{tier}</div>
                            <div className="text-[8px] font-bold text-white">${idx === 0 ? '0' : idx === 1 ? '29' : '99'}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {dataItem.index === 3 && (
                    <div className="flex-1 flex flex-col justify-center gap-1 z-10">
                      <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-wider">04 / RESULTS</span>
                      <h5 className="font-extrabold text-[12px] leading-tight text-white">Key Impact</h5>
                      <p className="text-[10px] font-semibold text-zinc-300 leading-snug line-clamp-3">
                        {project.result}
                      </p>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between text-[7px] font-mono text-zinc-600 border-t border-white/5 pt-1.5 z-10">
                    <span>{project.title.toUpperCase()}</span>
                    <span>PREVIEW SCREEN</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function ProjectDetail({ project, onBack, onContact }: ProjectDetailProps) {
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  const imagesList = project.images?.length
    ? project.images
    : project.image
    ? [project.image]
    : [];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeImageIndex === null || !imagesList.length) return;
      if (e.key === 'Escape') setActiveImageIndex(null);
      if (e.key === 'ArrowLeft') {
        setActiveImageIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : imagesList.length - 1));
      }
      if (e.key === 'ArrowRight') {
        setActiveImageIndex((prev) => (prev !== null && prev < imagesList.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeImageIndex, imagesList.length]);

  const closeLightbox = () => setActiveImageIndex(null);



  const SECTIONS = [
    { n: '01', label: 'Overview', body: project.overview },
    { n: '02', label: 'Problem', body: project.problem },
    { n: '03', label: 'Approach', body: project.approach },
  ];

  return (
    <div className="min-h-screen w-full relative bg-[#0a0a0a]">
      {/* Top bar */}
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-6 sm:px-10 py-5" style={{ borderBottom: '1px solid var(--border)' }}>
        <span className="font-bold text-[15px]">Malik Ahmad Rasheed</span>
        <button onClick={onBack} className="text-[11px] tracking-wider font-medium" style={{ color: 'var(--muted)' }}>
          ALL PROJECTS
        </button>
      </div>

      {/* Main Hero Section */}
      <Reveal>
        <section className="px-6 sm:px-10 pt-8 sm:pt-10 pb-7 sm:pb-9" style={{ borderBottom: '1px solid var(--border)' }}>
          <div className="mx-auto grid max-w-[1180px] lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-14 items-start">
            {/* Left Hero Details */}
            <div className="lg:pr-8 pt-1">
              <button 
                onClick={onBack} 
                className="inline-flex items-center gap-1.5 text-[13px] font-medium mb-24 sm:mb-28 hover:text-white transition-colors" 
                style={{ color: 'var(--muted)' }}
              >
                <ArrowLeft size={15} /> Back
              </button>
              <div className="text-[11px] tracking-[0.15em] font-semibold mb-5" style={{ color: 'var(--accent)' }}>
                {[project.tags, project.status].filter(Boolean).join(' · ').toUpperCase()}
              </div>
              <h1 className="font-extrabold leading-[1.02] mb-5 text-white" style={{ fontSize: 'clamp(3.1rem, 5.4vw, 4.35rem)', letterSpacing: '-0.02em' }}>
                {project.title}
              </h1>
              <p className="text-[15px] sm:text-[16px] leading-relaxed mb-8 text-zinc-400 max-w-[420px]">
                {project.desc}
              </p>
              <div className="flex items-center gap-3 flex-wrap">
                <a
                  href={project.links?.visit || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-[12px] font-semibold border border-white/15 text-zinc-300 hover:text-white hover:border-white/30 transition-all"
                >
                  Visit site <ExternalLink size={12} />
                </a>
                <a
                  href={project.links?.demo || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-[12px] font-semibold border border-white/15 text-zinc-300 hover:text-white hover:border-white/30 transition-all"
                >
                  Live demo <ExternalLink size={12} />
                </a>
              </div>
            </div>

            {/* Right Hero Animated Mockup Stack */}
            <div className="hidden sm:block pt-8 lg:pt-16 overflow-hidden">
              {imagesList.length === 1 ? (
                <SingleCard project={project} imageUrl={imagesList[0]} />
              ) : (
                <StackedCards project={project} images={imagesList} />
              )}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Main Content Layout Grid */}
      <div className="mx-auto grid max-w-[1180px] px-6 sm:px-10 pt-8 pb-12 lg:grid-cols-[1fr_292px] xl:grid-cols-[1fr_304px] gap-8 lg:gap-10 items-start">
        {/* Left Column: Visuals & Case Study Sections */}
        <div className="min-w-0 flex flex-col gap-5">
          
          <div className="text-[11px] tracking-[0.15em] font-semibold text-zinc-500 uppercase">
            SCREENSHOTS ({imagesList.length || 4})
          </div>

          {/* Visuals / Screenshots / Mockups */}
          <Reveal>
            <div className="flex flex-col gap-5">
              {imagesList.length > 0 ? (
                <>
                  {/* First image as Featured Hero Screenshot */}
                  <Reveal delay={80}>
                    <div
                      data-scroll-card
                      onClick={() => setActiveImageIndex(0)}
                      className="rounded-[8px] overflow-hidden border border-[var(--border)] bg-[#0d0d0d] shadow-lg group cursor-pointer transition-all duration-200 hover:border-zinc-500 w-full"
                    >
                      <div className="flex items-center justify-between px-3 py-1.5 border-b border-white/10 bg-[#0a0a0a]">
                        <span className="text-[10px] font-mono text-zinc-400 truncate">
                          {project.title.toLowerCase().replace(/[^a-z0-9]/g, '')}.app/screen-1
                        </span>
                        <Maximize2 size={11} className="text-zinc-500 group-hover:text-white transition-colors shrink-0 ml-2" />
                      </div>
                      <div className="w-full overflow-hidden bg-[#0d0d0d] relative">
                        <img
                          src={imagesList[0]}
                          alt={`${project.title} Hero Screenshot`}
                          className="w-full h-auto block group-hover:scale-[1.01] transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-xs font-medium text-white backdrop-blur-[2px]">
                          <Maximize2 size={16} /> Click to Expand Hero
                        </div>
                      </div>
                    </div>
                  </Reveal>

                  {/* Rest of the images in 2-Column Grid */}
                  {imagesList.length > 1 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {imagesList.slice(1).map((imgUrl, i) => (
                        <Reveal key={imgUrl} delay={160 + i * 90}>
                          <div
                            data-scroll-card
                            onClick={() => setActiveImageIndex(i + 1)}
                            className="rounded-[8px] overflow-hidden border border-[var(--border)] bg-[#0d0d0d] shadow-lg group cursor-pointer transition-all duration-200 hover:border-zinc-500"
                          >
                            <div className="flex items-center justify-between px-3 py-1.5 border-b border-white/10 bg-[#0a0a0a]">
                              <span className="text-[10px] font-mono text-zinc-400 truncate">
                                {project.title.toLowerCase().replace(/[^a-z0-9]/g, '')}.app/screen-{i + 2}
                              </span>
                              <Maximize2 size={11} className="text-zinc-500 group-hover:text-white transition-colors shrink-0 ml-2" />
                            </div>
                            <div className="w-full overflow-hidden bg-[#0d0d0d]">
                              <img
                                src={imgUrl}
                                alt={`${project.title} screenshot ${i + 2}`}
                                className="w-full h-auto block group-hover:scale-[1.02] transition-transform duration-300"
                              />
                            </div>
                          </div>
                        </Reveal>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <>
                  {/* Fallback code-based Screen Mockups */}
                  <div className="mb-2">
                    <ScreenHero project={project} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <ScreenFeature project={project} />
                    </div>
                    <div>
                      <ScreenWorkflow project={project} />
                    </div>
                  </div>

                  <div>
                    <ScreenPricing project={project} />
                  </div>
                </>
              )}
            </div>
          </Reveal>

          {/* Case Study Written Content */}
          <div className="mt-2 flex flex-col">
            {SECTIONS.map((s, i) => (
              <Reveal key={s.n} delay={i * 60}>
                <div className="py-8" style={{ borderTop: '1px solid var(--border)', borderBottom: i === SECTIONS.length - 1 ? '1px solid var(--border)' : undefined }}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[12px] font-semibold" style={{ color: 'var(--accent)' }}>
                      {s.n}
                    </span>
                    <span className="text-[11px] tracking-wider font-medium" style={{ color: 'var(--muted)' }}>
                      / {s.label.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-[14.5px] leading-relaxed max-w-2xl" style={{ color: 'var(--text)' }}>
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}

            <Reveal delay={180}>
              <div className="py-8" style={{ borderBottom: '1px solid var(--border)' }}>
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-[12px] font-semibold" style={{ color: 'var(--accent)' }}>
                    04
                  </span>
                  <span className="text-[11px] tracking-wider font-medium" style={{ color: 'var(--muted)' }}>
                    / FEATURES BUILT
                  </span>
                </div>
                <ul className="space-y-3 max-w-2xl">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[14px] leading-relaxed" style={{ color: 'var(--text)' }}>
                      <span className="mt-2 w-1 h-1 rounded-full shrink-0" style={{ background: 'var(--accent)' }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={220}>
              <div className="py-8" style={{ borderBottom: '1px solid var(--border)' }}>
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-[12px] font-semibold" style={{ color: 'var(--accent)' }}>
                    05
                  </span>
                  <span className="text-[11px] tracking-wider font-medium" style={{ color: 'var(--muted)' }}>
                    / TECH STACK
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((t) => (
                    <span key={t} className="text-[12.5px] px-3 py-1.5 rounded-md" style={{ border: '1px solid var(--border)', color: 'var(--text)' }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={260}>
              <div className="py-8">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-[12px] font-semibold" style={{ color: 'var(--accent)' }}>
                    06
                  </span>
                  <span className="text-[11px] tracking-wider font-medium" style={{ color: 'var(--muted)' }}>
                    / RESULT
                  </span>
                </div>
                <p className="font-semibold text-[19px] sm:text-[22px] leading-snug max-w-2xl">{project.result}</p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Right Column: Sticky Sidebar */}
        <div className="w-full lg:sticky lg:top-8 z-20 flex flex-col gap-5">
          <Reveal delay={100} className="w-full">
            {/* Premium Mini Preview Card */}
            <div 
              data-scroll-card
              className="rounded-[8px] border border-[var(--border)] bg-[#0d0d0d] p-5 flex items-center justify-between gap-4 overflow-hidden relative"
              style={{
                boxShadow: `0 0 30px -10px ${project.accent || 'var(--accent)'}15`,
              }}
            >
              <div 
                className="absolute -right-10 -bottom-10 w-28 h-28 rounded-full blur-2xl pointer-events-none opacity-40"
                style={{ background: project.accent || 'var(--accent)' }}
              />
              
              <div className="flex-1 min-w-0 z-10">
                <h4 className="font-extrabold text-[13px] sm:text-[14px] leading-tight mb-3 text-white">
                  {(project as Partial<FeaturedProjectData>).mockHeadline1 || project.title}{' '}
                  <span style={{ color: project.accent || 'var(--accent)' }}>
                    {(project as Partial<FeaturedProjectData>).mockHeadline2 || 'Built to perform.'}
                  </span>
                </h4>
                <a
                  href={project.links?.visit || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap transition-all hover:scale-105"
                  style={{ 
                    background: project.accent || 'var(--accent)', 
                    color: '#0a0a0a' 
                  }}
                >
                  {(project as Partial<FeaturedProjectData>).ctaPrimary || 'Explore project'} <ArrowUpRight size={11} />
                </a>
              </div>

              {project.image ? (
                <div className="w-[80px] h-[80px] rounded-lg overflow-hidden border border-white/10 shrink-0 bg-[#070707] z-10 flex items-center justify-center">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                </div>
              ) : (
                <div 
                  className="w-[80px] h-[80px] rounded-lg shrink-0 border border-white/10 z-10 flex items-center justify-center"
                  style={{ background: project.gradient || 'linear-gradient(135deg,#101010,#0a0a0a)' }}
                >
                  <span className="text-[10px] font-bold" style={{ color: project.accent || 'var(--accent)' }}>
                    {project.title.substring(0, 2).toUpperCase()}
                  </span>
                </div>
              )}
            </div>
          </Reveal>

          <Reveal delay={200} className="w-full">
            {/* Sidebar Details Panel */}
            <div data-scroll-card className="w-full rounded-[8px] p-5" style={{ border: '1px solid var(--border)', background: 'var(--panel)' }}>
              <div className="text-[11px] tracking-wider font-semibold mb-5" style={{ color: 'var(--muted)' }}>
                PROJECT INFO
              </div>

              <div className="mb-5">
                <div className="text-[12px] mb-1.5" style={{ color: 'var(--muted)' }}>
                  Built
                </div>
                <p className="text-[13px] leading-relaxed">{project.builtDesc}</p>
              </div>

              <div className="mb-5">
                <div className="text-[12px] mb-2" style={{ color: 'var(--muted)' }}>
                  Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((t) => (
                    <span key={t} className="text-[11px] px-2.5 py-1 rounded-md" style={{ border: '1px solid var(--border)', color: 'var(--text)' }}>
                      {t.toUpperCase()}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <div className="text-[12px] mb-2" style={{ color: 'var(--muted)' }}>
                  Links
                </div>
                <div className="space-y-1.5">
                  <a 
                    href={project.links?.visit || '#'} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-[13px] font-medium hover:text-[var(--accent)] transition-colors"
                  >
                    Visit site <ExternalLink size={11} />
                  </a>
                  <a 
                    href={project.links?.demo || '#'} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-[13px] font-medium hover:text-[var(--accent)] transition-colors"
                  >
                    Live demo <ExternalLink size={11} />
                  </a>
                </div>
              </div>

              <button
                onClick={onContact}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md text-[13px] font-semibold bg-[#0d0d0d] hover:bg-black transition-colors"
                style={{ border: '1px solid var(--border)' }}
              >
                Discuss a project <ArrowUpRight size={13} />
              </button>
            </div>
          </Reveal>

        </div>
      </div>

      {/* Lightbox / Fullscreen Modal */}
      {activeImageIndex !== null && imagesList.length > 0 && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
          onClick={closeLightbox}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between z-10" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3">
              <span className="text-[14px] font-semibold text-white">{project.title}</span>
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/10 text-zinc-400 font-mono">
                {activeImageIndex + 1} / {imagesList.length}
              </span>
            </div>
            <button
              onClick={closeLightbox}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close"
            >
              <X size={20} />
            </button>
          </div>

          {/* Main Full View Container */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {imagesList.length > 1 && (
              <button
                onClick={() =>
                  setActiveImageIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : imagesList.length - 1))
                }
                className="absolute left-2 sm:left-6 z-10 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/10 transition-all hover:scale-110"
                aria-label="Previous image"
              >
                <ChevronLeft size={24} />
              </button>
            )}

            <img
              src={imagesList[activeImageIndex]}
              alt={`${project.title} Full view ${activeImageIndex + 1}`}
              className="max-h-[78vh] max-w-[92vw] object-contain rounded-xl shadow-2xl transition-all duration-300"
            />

            {imagesList.length > 1 && (
              <button
                onClick={() =>
                  setActiveImageIndex((prev) => (prev !== null && prev < imagesList.length - 1 ? prev + 1 : 0))
                }
                className="absolute right-2 sm:right-6 z-10 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/10 transition-all hover:scale-110"
                aria-label="Next image"
              >
                <ChevronRight size={24} />
              </button>
            )}
          </div>

          {/* Bottom Thumbnail Strip Carousel */}
          {imagesList.length > 1 && (
            <div
              className="flex items-center justify-center gap-2.5 overflow-x-auto py-2 px-4 scrollbar-thin z-10"
              onClick={(e) => e.stopPropagation()}
            >
              {imagesList.map((url, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative rounded-lg overflow-hidden border-2 transition-all shrink-0 w-16 h-11 ${
                    idx === activeImageIndex
                      ? 'border-[var(--accent)] scale-105 opacity-100 shadow-md'
                      : 'border-transparent opacity-40 hover:opacity-80'
                  }`}
                >
                  <img src={url} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
