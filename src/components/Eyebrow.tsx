export default function Eyebrow({ n }: { n: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="text-[13px] font-semibold" style={{ color: 'var(--accent)' }}>
        {n}
      </span>
      <span className="w-8 h-px" style={{ background: 'var(--border)' }} />
    </div>
  );
}
