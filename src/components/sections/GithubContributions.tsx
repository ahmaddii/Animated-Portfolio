import { useState } from 'react';
import { GitHubCalendar } from 'react-github-calendar';
import Reveal from '@/components/Reveal';
import ProximityTextWeight from '@/components/ProximityTextWeight';
import { ChevronDown } from 'lucide-react';
import Lottie from 'lottie-react';
import fireAnimationData from '@/assets/fire/Fire_animation.json';

export default function GithubContributions({ sectionRef }: { sectionRef?: (el: HTMLElement | null) => void }) {
  const [selectedYear, setSelectedYear] = useState<number | 'last'>(2026);
  
  const years = [2026, 2025, 2024];

  const explicitTheme = {
    light: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
    dark: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
  };

  return (
    <section ref={sectionRef} data-id="github" className="px-6 sm:px-10 pt-16 pb-12 sm:pt-20 sm:pb-16 border-t border-[var(--border)]">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <div className="mb-8 flex items-center gap-3">
            <h2 className="font-extrabold" style={{ fontSize: 'clamp(1.9rem, 4.5vw, 2.8rem)', letterSpacing: '-0.02em' }}>
              <ProximityTextWeight text="GitHub Activity" />
            </h2>
            <Lottie animationData={fireAnimationData} loop={true} className="h-9 w-9 sm:h-11 sm:w-11 shrink-0" />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            
            {/* Main Calendar Panel */}
            <div className="flex-1 w-full rounded-xl p-5 overflow-hidden relative transition-colors" style={{ background: 'var(--panel)', border: '1px solid var(--border)', color: 'var(--text)' }}>
              <div className="flex justify-end mb-4 relative z-10 pr-1">
                <div className="hidden sm:flex items-center gap-1.5 text-[12px] text-zinc-500 hover:text-[var(--text)] transition-colors cursor-pointer">
                  Contribution settings <ChevronDown size={14} />
                </div>
              </div>
              
              <div className="overflow-x-auto pb-2 scrollbar-thin relative z-0">
                <div className="min-w-[700px]">
                  <GitHubCalendar 
                    username="ahmaddii" 
                    year={selectedYear}
                    colorScheme="dark"
                    theme={explicitTheme}
                    style={{ color: 'var(--text)' }}
                    blockRadius={2}
                    blockMargin={4}
                    blockSize={11}
                  />
                </div>
              </div>
            </div>

            {/* Right Year Selector */}
            <div className="flex lg:flex-col gap-2 shrink-0 overflow-x-auto w-full lg:w-[100px] pb-2 lg:pb-0 pt-1 lg:pt-8">
              {years.map((year) => (
                <button
                  key={year}
                  onClick={() => setSelectedYear(year)}
                  className={`px-4 py-2 rounded-md text-[13px] font-medium transition-colors whitespace-nowrap text-left ${
                    selectedYear === year
                      ? 'shadow-md'
                      : 'hover:bg-white/5 bg-transparent'
                  }`}
                  style={{
                    background: selectedYear === year ? 'var(--accent)' : 'transparent',
                    color: selectedYear === year ? '#0a0a0a' : 'var(--muted)'
                  }}
                >
                  {year}
                </button>
              ))}
            </div>

          </div>
        </Reveal>
      </div>
    </section>
  );
}
