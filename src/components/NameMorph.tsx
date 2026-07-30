import { useState, useEffect, useRef } from 'react';
import { useSound } from '@/context/SoundContext';

const NAMES = [
  { text: 'Malik Ahmad', lang: 'English' },
  { text: 'مالك أحمد', lang: 'Arabic' },
  { text: 'マリク・アフマド', lang: 'Japanese' },
  { text: '马立克·艾哈迈德', lang: 'Chinese' },
  { text: '말릭 아마드', lang: 'Korean' },
  { text: 'मलिक अहमद', lang: 'Hindi' },
  { text: 'Малик Ахмад', lang: 'Russian' },
  { text: 'Μαλίκ Αχμάντ', lang: 'Greek' },
  { text: 'ملک احمد', lang: 'Urdu' }
];

export default function NameMorph() {
  const { playClick } = useSound();
  const [currentIndex, setCurrentIndex] = useState(8); // Start with Urdu
  const [displayedText, setDisplayedText] = useState('');
  const [isMorphing, setIsMorphing] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Typing effect
  useEffect(() => {
    let i = 0;
    const targetText = NAMES[currentIndex].text;
    
    // If we're coming from a morph transition, wait for it to fade out before typing
    // Otherwise (initial load), type immediately
    setDisplayedText(''); 
    
    const interval = setInterval(() => {
      if (i < targetText.length) {
        setDisplayedText(targetText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 250); // Slow, smooth typing speed (ms per character)

    return () => clearInterval(interval);
  }, [currentIndex]);

  // Close dropdown if clicked outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectLanguage = (index: number) => {
    setIsDropdownOpen(false);
    if (index !== currentIndex) {
      setIsMorphing(true);
      setTimeout(() => {
        setCurrentIndex(index);
        setIsMorphing(false);
      }, 400); // Smooth manual transition out
    }
  };

  return (
    <div className="relative flex flex-col items-center sm:items-end name-morph-container">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;1,600&family=Amiri:ital,wght@0,400;0,700;1,400&display=swap');
          .font-calligraphy {
            font-family: 'Playfair Display', 'Amiri', serif;
          }
          @keyframes cursor-blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
          }
          .animate-cursor-blink {
            animation: cursor-blink 1s step-end infinite;
          }
        `}
      </style>

      <div className="relative z-10 flex flex-col items-center sm:items-end w-full" ref={dropdownRef}>
        <div className="h-[45px] sm:h-[60px] flex items-center justify-center sm:justify-end relative">
          <h2 
            onClick={() => {
              playClick();
              setIsDropdownOpen(!isDropdownOpen);
            }}
            className={`font-calligraphy font-semibold italic text-transparent bg-clip-text bg-gradient-to-r from-white via-[#f4f4f4] to-[var(--accent)] transition-all duration-700 ease-in-out cursor-pointer hover:opacity-80 ${
              isMorphing ? 'opacity-0 blur-md scale-95 translate-y-1' : 'opacity-100 blur-0 scale-100 translate-y-0'
            }`}
            style={{ 
              fontSize: 'clamp(2rem, 5vw, 3.2rem)', 
              letterSpacing: '0.02em', 
              textShadow: '0 0 20px rgba(213,227,48,0.1)' 
            }}
            dir={['Arabic', 'Urdu'].includes(NAMES[currentIndex].lang) ? 'rtl' : 'ltr'}
            title="Click to select language"
          >
            {displayedText}
            <span className="animate-cursor-blink inline-block -ml-1 sm:-ml-2" style={{ WebkitTextFillColor: 'var(--accent)' }}>_</span>
          </h2>

          {/* Language Selector Dropdown */}
          {isDropdownOpen && (
            <div className="absolute top-full sm:right-0 mt-2 p-2 rounded-lg border border-[var(--border)] bg-[#121212]/95 backdrop-blur-md shadow-2xl z-50 flex flex-col gap-1 min-w-[140px] animate-in fade-in slide-in-from-top-2 duration-200">
              {NAMES.map((item, idx) => (
                <button
                  key={item.lang}
                  onClick={() => {
                    playClick();
                    handleSelectLanguage(idx);
                  }}
                  className={`text-left px-3 py-1.5 text-[12px] rounded-md transition-colors ${
                    currentIndex === idx 
                      ? 'bg-[var(--accent)] text-[#0a0a0a] font-semibold' 
                      : 'text-[var(--muted)] hover:bg-[#222] hover:text-white'
                  }`}
                >
                  {item.lang}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
