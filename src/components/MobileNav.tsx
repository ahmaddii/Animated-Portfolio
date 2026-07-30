import { NAV } from '@/data/profile';
import { useSound } from '@/context/SoundContext';
import { VolumeX } from 'lucide-react';

interface MobileNavProps {
  active: string;
  onNavigate: (id: string) => void;
}

export default function MobileNav({ active, onNavigate }: MobileNavProps) {
  const { playClick, soundEnabled, toggleSound } = useSound();

  return (
    <>
      {/* Top Bar */}
      <div
        className="md:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-5 py-3.5"
        style={{
          background: 'rgba(10, 10, 10, 0.65)',
          borderBottom: '1px solid var(--border)',
          backdropFilter: 'blur(16px) saturate(180%)',
          WebkitBackdropFilter: 'blur(16px) saturate(180%)',
        }}
      >
        <div>
          <div className="font-bold text-[14px] text-white">Malik Ahmad Rasheed</div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleSound}
            className={`flex items-center justify-center w-7 h-7 rounded-full border transition-all duration-300 ${
              soundEnabled 
                ? 'bg-[var(--accent)] text-[#0a0a0a] border-[var(--accent)]' 
                : 'bg-[#121212]/80 text-[var(--muted)] border-[var(--border)]'
            }`}
          >
            {soundEnabled ? (
              <div className="flex items-end justify-center gap-[1.5px] h-2.5 w-3 opacity-90">
                <div className="w-[2px] bg-current rounded-full h-full animate-eq" style={{ animationDelay: '0ms', animationDuration: '0.9s' }} />
                <div className="w-[2px] bg-current rounded-full h-full animate-eq" style={{ animationDelay: '200ms', animationDuration: '1.2s' }} />
                <div className="w-[2px] bg-current rounded-full h-full animate-eq" style={{ animationDelay: '400ms', animationDuration: '0.8s' }} />
                <div className="w-[2px] bg-current rounded-full h-full animate-eq" style={{ animationDelay: '100ms', animationDuration: '1.1s' }} />
              </div>
            ) : (
              <VolumeX size={12} />
            )}
          </button>
          
          <button 
            onClick={() => {
              playClick();
              window.open('https://github.com/ahmaddii', '_blank');
            }}
            className="text-[12px] px-3.5 py-1.5 font-semibold transition-colors flex items-center gap-1.5"
            style={{ 
              backgroundColor: 'var(--text)', 
              color: 'var(--bg)', 
              borderRadius: '100px' 
            }}
          >
            Resume
          </button>
        </div>
      </div>

      {/* Bottom Navigation Grid */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-3 py-3 pb-safe"
        style={{ 
          background: 'rgba(10,10,10,0.92)', 
          borderTop: '1px solid var(--border)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <div className="grid grid-cols-4 gap-1">
          {NAV.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  playClick();
                  onNavigate(item.id);
                }}
                className="flex flex-col items-center justify-center text-center py-2 px-1 rounded-md transition-colors"
                style={{ 
                  backgroundColor: isActive ? 'var(--panel)' : 'transparent',
                  color: isActive ? 'var(--text)' : 'var(--muted)',
                  border: isActive ? '1px solid var(--border)' : '1px solid transparent'
                }}
              >
                <span className="text-[10px] font-bold tracking-wider mb-0.5" style={{ color: isActive ? 'var(--accent)' : 'inherit' }}>
                  {item.num}
                </span>
                <span className="text-[10px] font-medium truncate w-full">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
