export default function ScrollProgress({ progress }: { progress: number }) {
  return (
    <div
      className="fixed top-0 left-0 h-[2px] z-50"
      style={{
        width: `${progress * 100}%`,
        background: 'var(--accent)',
        transition: 'width .1s linear',
      }}
    />
  );
}
