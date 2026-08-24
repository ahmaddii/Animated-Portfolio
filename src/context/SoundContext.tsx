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
const AMBIENT_TRACK_VOLUME = 0.08;
const AMBIENT_TRACK_LOOP_AT_SECONDS = 80;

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
  const soundEnabledRef = useRef(soundEnabled);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
    localStorage.setItem('portfolio_sound_enabled', String(soundEnabled));
  }, [soundEnabled]);

  useEffect(() => {
    if (!ambientAudioRef.current) {
      const audio = new Audio('/assets/background.mp3');
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = AMBIENT_TRACK_VOLUME;

      audio.addEventListener('timeupdate', () => {
        if (audio.currentTime >= AMBIENT_TRACK_LOOP_AT_SECONDS) {
          audio.currentTime = 0;
        }
      });

      audio.addEventListener('play', () => setIsPlaying(true));
      audio.addEventListener('pause', () => setIsPlaying(false));
      audio.addEventListener('ended', () => setIsPlaying(false));

      ambientAudioRef.current = audio;
    }

    return () => {
      if (ambientAudioRef.current) {
        ambientAudioRef.current.pause();
        ambientAudioRef.current.src = '';
        ambientAudioRef.current.load();
        ambientAudioRef.current = null;
      }
      audioContextRef.current?.close().catch(() => { });
      audioContextRef.current = null;
    };
  }, []);

  useEffect(() => {
    const audio = ambientAudioRef.current;
    if (!audio) return;

    const playAmbient = () => {
      if (!soundEnabledRef.current || !ambientAudioRef.current) return;

      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }

      if (audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume().catch(() => { });
      }

      ambientAudioRef.current.play().catch(() => { });
    };

    const removeInteractionListeners = () => {
      document.removeEventListener('pointerdown', playAmbient);
      document.removeEventListener('keydown', playAmbient);
      document.removeEventListener('touchstart', playAmbient);
    };

    if (soundEnabled) {
      playAmbient();
      if (audio.paused) {
        // Browsers block audible autoplay until the visitor interacts with the page.
        document.addEventListener('pointerdown', playAmbient, { once: true });
        document.addEventListener('keydown', playAmbient, { once: true });
        document.addEventListener('touchstart', playAmbient, { once: true });
      }
    } else {
      audio.pause();
      setIsPlaying(false);
      if (audioContextRef.current?.state === 'running') {
        audioContextRef.current.suspend().catch(() => { });
      }
    }

    return removeInteractionListeners;
  }, [soundEnabled]);

  const toggleSound = () => setSoundEnabled((prev) => !prev);

  const ensureAudioContext = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }

    const ctx = audioContextRef.current;
    if (ctx.state === 'suspended') ctx.resume().catch(() => { });
    return ctx;
  };

  const playTone = (freq: number, type: OscillatorType, duration: number, vol: number) => {
    if (!soundEnabled) return;

    const ctx = ensureAudioContext();
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(vol, ctx.currentTime + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  };

  const playHover = () => {
    // Hover sounds intentionally disabled.
  };

  const playClick = () => {
    if (!soundEnabled) return;

    const ctx = ensureAudioContext();
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.05);

    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.005);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.05);
  };

  const playMajorInteraction = () => {
    playTone(300, 'triangle', 0.8, 0.04);
    window.setTimeout(() => playTone(450, 'triangle', 0.7, 0.03), 100);
    window.setTimeout(() => playTone(600, 'triangle', 0.6, 0.02), 200);
  };

  return (
    <SoundContext.Provider value={{ soundEnabled, isPlaying, toggleSound, playHover, playClick, playMajorInteraction }}>
      {children}
    </SoundContext.Provider>
  );
}
