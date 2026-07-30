import { VolumeX, Volume2 } from 'lucide-react';
import { useSound } from '@/context/SoundContext';

export default function SoundToggle() {
  const { soundEnabled, isPlaying, toggleSound } = useSound();

  return (
    <div className="hidden md:flex fixed bottom-6 right-6 z-[100] flex-col items-center pointer-events-none">
      
      {/* Cloud Badge / Tooltip */}
      {soundEnabled && (
        <div className="flex flex-col items-center mb-1 animate-in fade-in slide-in-from-bottom-2 duration-500 pointer-events-auto">
          {/* Main Bubble */}
          <div className="px-3 py-1.5 rounded-3xl bg-[#121212] border border-[var(--border)] text-[10px] font-bold text-white shadow-xl relative z-10 whitespace-nowrap">
            Trying to off the music
          </div>
          {/* Thought trail dots pointing down towards the speaker */}
          <div className="w-1.5 h-1.5 rounded-full bg-[#121212] border border-[var(--border)] mt-1 ml-3 shadow-xl"></div>
          <div className="w-1 h-1 rounded-full bg-[#121212] border border-[var(--border)] mt-0.5 ml-5 shadow-xl"></div>
        </div>
      )}

      <button
        onClick={toggleSound}
        className={`pointer-events-auto flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-300 shadow-2xl overflow-hidden group ${
          soundEnabled 
            ? 'bg-[var(--accent)] text-[#0a0a0a] border-[var(--accent)]' 
            : 'bg-[#121212]/80 text-[var(--muted)] border-[var(--border)] hover:border-[#444] hover:text-white backdrop-blur-md'
        }`}
        aria-label={soundEnabled ? "Disable sound" : "Enable sound"}
        title={soundEnabled ? "Sound On" : "Sound Off"}
      >
        {isPlaying ? (
          <div className="flex items-end justify-center gap-[2px] h-3.5 w-4 opacity-90 group-hover:opacity-100 transition-opacity">
            <div className="w-[3px] bg-current rounded-full h-full animate-eq" style={{ animationDelay: '0ms', animationDuration: '0.9s' }} />
            <div className="w-[3px] bg-current rounded-full h-full animate-eq" style={{ animationDelay: '200ms', animationDuration: '1.2s' }} />
            <div className="w-[3px] bg-current rounded-full h-full animate-eq" style={{ animationDelay: '400ms', animationDuration: '0.8s' }} />
            <div className="w-[3px] bg-current rounded-full h-full animate-eq" style={{ animationDelay: '100ms', animationDuration: '1.1s' }} />
          </div>
        ) : soundEnabled ? (
          <Volume2 size={16} />
        ) : (
          <VolumeX size={16} />
        )}
      </button>
    </div>
  );
}
