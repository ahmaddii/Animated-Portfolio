import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

interface SoundContextType {
  soundEnabled: boolean;
  isPlaying: boolean;
  toggleSound: () => void;
  playHover: () => void;
  playClick: () => void;
  playMajorInteraction: () => void;
}

const SoundContext = createContext<SoundContextType | null>(null);

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error('useSound must be used within a SoundProvider');
  }
  return context;
}

export function SoundProvider({ children }: { children: ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem('portfolio_sound_enabled');
    return saved !== null ? JSON.parse(saved) : true;
  });
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const ambientAudioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize state from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('portfolio_sound_enabled');
    if (saved !== null) {
      setSoundEnabled(JSON.parse(saved));
    }
  }, []);

  // Handle ambient track playback and audio context lifecycle
  useEffect(() => {
    if (soundEnabled) {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }

      if (audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume();
      }

      if (!ambientAudioRef.current) {
        // User's custom background music from public/assets
        const audio = new Audio('/assets/background.mp3');
        audio.loop = true;
        audio.volume = 0.001; // Extremely subtle background volume so it doesn't overpower at 100% system volume

        // Loop specifically at 1 minute and 20 seconds (80 seconds)
        audio.addEventListener('timeupdate', () => {
          if (audio.currentTime >= 80) {
            audio.currentTime = 0;
          }
        });

        audio.addEventListener('play', () => setIsPlaying(true));
        audio.addEventListener('pause', () => setIsPlaying(false));

        ambientAudioRef.current = audio;
      }

      const audio = ambientAudioRef.current;

      audio.play().catch(() => {
        // Autoplay blocked by browser policy. Play on first user interaction.
        const playOnInteraction = () => {
          if (ambientAudioRef.current && soundEnabled) {
            ambientAudioRef.current.play().catch(() => { });
          }
          document.removeEventListener('click', playOnInteraction);
          document.removeEventListener('keydown', playOnInteraction);
          document.removeEventListener('touchstart', playOnInteraction);
        };
        document.addEventListener('click', playOnInteraction);
        document.addEventListener('keydown', playOnInteraction);
        document.addEventListener('touchstart', playOnInteraction);
      });

      localStorage.setItem('portfolio_sound_enabled', 'true');
    } else {
      if (ambientAudioRef.current) {
        ambientAudioRef.current.pause();
      }
      if (audioContextRef.current && audioContextRef.current.state === 'running') {
        audioContextRef.current.suspend();
      }
      localStorage.setItem('portfolio_sound_enabled', 'false');
    }
  }, [soundEnabled]);

  const toggleSound = () => setSoundEnabled((prev) => !prev);

  // Helper to play a synthesized tone
  const playTone = (freq: number, type: OscillatorType, duration: number, vol: number) => {
    if (!soundEnabled || !audioContextRef.current) return;

    const ctx = audioContextRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    // Envelope
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(vol, ctx.currentTime + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  };

  const playHover = () => {
    // Left empty since hover sounds were removed, but keeping function to avoid breaking imports
  };

  const playClick = () => {
    if (!soundEnabled || !audioContextRef.current) return;
    const ctx = audioContextRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    // Sine wave with a rapid pitch drop creates a soft, premium "thump" or "tick"
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.05);

    // Extremely fast envelope for a snappy click
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.005);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.05);
  };

  const playMajorInteraction = () => {
    // A soft harmonic swell for opening case studies
    playTone(300, 'triangle', 0.8, 0.04);
    setTimeout(() => playTone(450, 'triangle', 0.7, 0.03), 100);
    setTimeout(() => playTone(600, 'triangle', 0.6, 0.02), 200);
  };

  return (
    <SoundContext.Provider value={{ soundEnabled, isPlaying, toggleSound, playHover, playClick, playMajorInteraction }}>
      {children}
    </SoundContext.Provider>
  );
}
