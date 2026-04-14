const techs = [
  { name: 'React', color: '#61DAFB' },
  { name: 'Next.js', color: '#ffffff' },
  { name: 'TypeScript', color: '#3178C6' },
  { name: 'Node.js', color: '#339933' },
  { name: 'Express', color: '#888888' },
  { name: 'MongoDB', color: '#47A248' },
  { name: 'Redux', color: '#764ABC' },
  { name: 'Tailwind', color: '#06B6D4' },
  { name: 'JavaScript', color: '#F7DF1E' },
  { name: 'HTML', color: '#E34F26' },
  { name: 'CSS', color: '#1572B6' },
];

export default function TechStrip() {
  const doubled = [...techs, ...techs];
  return (
    <div style={{
      borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)',
      padding: '16px 0', overflow: 'hidden', position: 'relative', zIndex: 1,
    }}>
      <div style={{
        display: 'flex', gap: 24, alignItems: 'center',
        whiteSpace: 'nowrap', animation: 'scrollStrip 22s linear infinite',
      }}>
        {doubled.map((t, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '6px 14px', borderRadius: 100,
            background: 'var(--surface)', border: '1px solid var(--border)',
            fontSize: 12, fontWeight: 500, color: 'var(--muted)', flexShrink: 0,
          }}>
            <span style={{
              width: 8, height: 8, borderRadius: '50%',
              background: t.color, flexShrink: 0,
            }} />
            {t.name}
          </div>
        ))}
      </div>
    </div>
  );
}
