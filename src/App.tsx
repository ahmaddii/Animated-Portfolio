import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

import CursorGlow from '@/components/CursorGlow';
import ScrollProgress from '@/components/ScrollProgress';
import Sidebar from '@/components/Sidebar';
import MobileNav from '@/components/MobileNav';
import Marquee from '@/components/Marquee';

import Intro from '@/components/sections/Intro';
import FeaturedProject from '@/components/sections/FeaturedProject';
import About from '@/components/sections/About';
import Expertise from '@/components/sections/Expertise';
import Education from '@/components/sections/Education';
import AiMlSkills from '@/components/sections/AiMlSkills';
import GithubContributions from '@/components/sections/GithubContributions';
import Projects from '@/components/sections/Projects';
import Stack from '@/components/sections/Stack';
import Contact from '@/components/sections/Contact';
import LocalTime from '@/components/LocalTime';
import CommandPalette from '@/components/CommandPalette';
import SoundToggle from '@/components/SoundToggle';

import ProjectDetail from '@/components/project-detail/ProjectDetail';

import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { NAV } from '@/data/profile';
import type { Project, FeaturedProjectData } from '@/types';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const { active, refs } = useActiveSection(NAV.map((n) => n.id));
  const appRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const scrollProgress = useScrollProgress();
  const [selectedProject, setSelectedProject] = useState<Project | FeaturedProjectData | null>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      duration: 1.4,
      easing: (t) => 1 - Math.pow(1 - t, 5),
      lerp: 0.06,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.9,
    });

    lenis.on('scroll', ScrollTrigger.update);
    lenisRef.current = lenis;
    return () => {
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    lenisRef.current?.resize();
    ScrollTrigger.refresh();
  }, [selectedProject]);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !appRef.current) return;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>('main > *');
      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { y: 34, opacity: 0.94 },
          {
            y: 0,
            opacity: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 95%',
              end: 'top 38%',
              scrub: 0.8,
            },
          }
        );
      });

      const cards = gsap.utils.toArray<HTMLElement>('[data-scroll-card]');
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 30, scale: 0.985 },
          {
            y: 0,
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 95%',
              end: 'top 58%',
              scrub: 0.55 + (index % 3) * 0.08,
            },
          }
        );
      });

      const media = gsap.utils.toArray<HTMLElement>('[data-scroll-media]');
      media.forEach((item) => {
        gsap.fromTo(
          item,
          { y: -18 },
          {
            y: 18,
            ease: 'none',
            scrollTrigger: {
              trigger: item,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.1,
            },
          }
        );
      });
    }, appRef);

    return () => ctx.revert();
  }, [selectedProject]);

  const scrollTo = (id: string) => {
    const target = refs.current[id];
    if (target && lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: -12,
        duration: 1.2,
      });
    } else {
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openCaseStudy = (project: Project | FeaturedProjectData) => setSelectedProject(project);
  const closeCaseStudy = () => setSelectedProject(null);
  const goToContactFromDetail = () => {
    setSelectedProject(null);
    setTimeout(() => scrollTo('contact'), 60);
  };

  return (
    <div ref={appRef} className="min-h-screen w-full">
      <CursorGlow />
      <ScrollProgress progress={scrollProgress} />
      <SoundToggle />

      {selectedProject ? (
        <ProjectDetail project={selectedProject} onBack={closeCaseStudy} onContact={goToContactFromDetail} />
      ) : (
        <div className="flex">
          <Sidebar active={active} onNavigate={scrollTo} />
          {/* Mobile Navigation (Top & Bottom) */}
          <MobileNav
            active={active}
            onNavigate={(id) => {
              scrollTo(id);
            }}
          />

          <CommandPalette onNavigate={scrollTo} />

          {/* Main Content */}
          <main className="flex-1 min-w-0 pt-16 pb-[140px] md:pt-0 md:pb-0">
            <Intro sectionRef={(el) => (refs.current.intro = el)} onNavigate={scrollTo} />
            <Marquee />
            <FeaturedProject onOpenCaseStudy={openCaseStudy} />
            <About sectionRef={(el) => (refs.current.about = el)} />
            <Education sectionRef={(el) => (refs.current.education = el)} />
            <AiMlSkills sectionRef={(el) => (refs.current['ai-ml'] = el)} />
            <GithubContributions sectionRef={(el) => (refs.current['github'] = el)} />
            <Projects sectionRef={(el) => (refs.current.projects = el)} onOpenCaseStudy={openCaseStudy} />
            <Expertise sectionRef={(el) => (refs.current.expertise = el)} />
            <Stack sectionRef={(el) => (refs.current.stack = el)} />
            <Contact sectionRef={(el) => (refs.current.contact = el)} />

            <footer
              className="px-6 sm:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px]"
              style={{ color: 'var(--muted)', borderTop: '1px solid var(--border)' }}
            >
              <span>© {new Date().getFullYear()} Malik Ahmad Rasheed</span>
              <LocalTime />
            </footer>
          </main>
        </div>
      )}
    </div>
  );
}
