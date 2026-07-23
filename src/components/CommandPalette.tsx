import { useState, useEffect, useRef } from 'react';
import { Search, Command } from 'lucide-react';
import { NAV } from '@/data/profile';

interface CommandPaletteProps {
  onNavigate: (id: string) => void;
}

export default function CommandPalette({ onNavigate }: CommandPaletteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredNav = NAV.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle with Cmd+K or Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
      
      // Close on Escape
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredNav.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredNav.length) % filteredNav.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredNav.length > 0) {
        handleSelect(filteredNav[selectedIndex].id);
      }
    }
  };

  const handleSelect = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4 sm:px-0"
      onClick={() => setIsOpen(false)}
    >
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        style={{ animation: 'fadeIn 0.2s ease-out' }}
      />
      
      <div 
        className="relative w-full max-w-[540px] rounded-2xl overflow-hidden shadow-2xl flex flex-col"
        style={{ 
          background: 'rgba(20, 20, 20, 0.85)',
          border: '1px solid rgba(255,255,255,0.1)',
          backdropFilter: 'blur(24px) saturate(180%)',
          WebkitBackdropFilter: 'blur(24px) saturate(180%)',
          animation: 'slideDown 0.2s ease-out',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-4 border-b border-white/10">
          <Search size={18} className="text-zinc-400" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or search..."
            className="flex-1 bg-transparent border-none outline-none text-white text-[15px] placeholder:text-zinc-500"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <div className="flex items-center gap-1 text-[10px] text-zinc-500 bg-white/5 px-2 py-1 rounded">
            <Command size={10} /> K
          </div>
        </div>

        <div className="max-h-[340px] overflow-y-auto py-2">
          {filteredNav.length === 0 ? (
            <div className="px-4 py-8 text-center text-[13px] text-zinc-500">
              No results found.
            </div>
          ) : (
            <div className="flex flex-col gap-1 px-2">
              <div className="px-3 py-2 text-[10px] font-semibold tracking-wider text-zinc-500">
                NAVIGATION
              </div>
              {filteredNav.map((item, index) => {
                const isSelected = index === selectedIndex;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item.id)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className="flex items-center gap-3 px-3 py-3 rounded-lg text-left transition-colors"
                    style={{
                      background: isSelected ? 'rgba(255,255,255,0.06)' : 'transparent',
                    }}
                  >
                    <span 
                      className="text-[11px] w-5" 
                      style={{ color: isSelected ? 'var(--accent)' : 'var(--muted)' }}
                    >
                      {item.num}
                    </span>
                    <span 
                      className="text-[14px] font-medium"
                      style={{ color: isSelected ? 'var(--text)' : 'var(--muted)' }}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}
