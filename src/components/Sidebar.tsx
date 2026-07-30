import { Command } from 'lucide-react';
import { NAV } from '@/data/profile';
import { useSound } from '@/context/SoundContext';

interface SidebarProps {
  active: string;
  onNavigate: (id: string) => void;
}

export default function Sidebar({ active, onNavigate }: SidebarProps) {
  const { playClick } = useSound();

  return (
    <aside
      className="hidden md:flex flex-col w-[220px] shrink-0 h-screen sticky top-0 px-6 py-8"
      style={{ borderRight: '1px solid var(--border)' }}
    >
      <div className="mb-10">
        <div className="font-bold text-[15px] mb-1">Malik Ahmad Rasheed</div>
        <div className="text-[12px] mb-3" style={{ color: 'var(--muted)' }}>
          Islamabad, Pakistan
        </div>
        <div className="text-[12px] mb-3" style={{ color: 'var(--muted)' }}>
          Software Engineer
        </div>
        <div
          className="flex items-center gap-1.5 text-[11px] tracking-wider font-medium"
          style={{ color: 'var(--accent)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
          AVAILABLE
        </div>
      </div>

      <nav className="flex flex-col gap-0.5">
        {NAV.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              playClick();
              onNavigate(item.id);
            }}
            className="nav-item flex items-center gap-3 px-3 py-2.5 rounded-md text-left"
            style={{
              background: active === item.id ? 'var(--panel)' : 'transparent',
              borderLeft: active === item.id ? '2px solid var(--accent)' : '2px solid transparent',
            }}
          >
            <span
              className="text-[11px] w-5"
              style={{ color: active === item.id ? 'var(--accent)' : 'var(--muted)' }}
            >
              {item.num}
            </span>
            <span
              className="text-[13.5px] font-medium"
              style={{ color: active === item.id ? 'var(--text)' : 'var(--muted)' }}
            >
              {item.label}
            </span>
          </button>
        ))}
      </nav>

      <div className="mt-auto flex items-center gap-2 text-[11px] pt-6" style={{ color: 'var(--muted)' }}>
        <span className="flex items-center gap-1 px-1.5 py-0.5 rounded" style={{ border: '1px solid var(--border)' }}>
          <Command size={10} /> K
        </span>
        Navigate
      </div>
    </aside>
  );
}
