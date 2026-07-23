import { SKILLS_MARQUEE } from '@/data/profile';

export default function Marquee() {
  return (
    <div
      className="marquee-row marquee-fade relative overflow-hidden py-5"
      style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'var(--panel)' }}
    >
      <div className="marquee-track">
        {[...SKILLS_MARQUEE, ...SKILLS_MARQUEE].map((tag, i) => (
          <span key={i} className="flex items-center gap-6 shrink-0 pl-6">
            <span
              className="text-[12px] tracking-[0.15em] font-semibold whitespace-nowrap"
              style={{ color: i % SKILLS_MARQUEE.length === 0 ? 'var(--accent)' : 'var(--muted)' }}
            >
              {tag}
            </span>
            <span style={{ color: 'var(--border)' }}>/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
