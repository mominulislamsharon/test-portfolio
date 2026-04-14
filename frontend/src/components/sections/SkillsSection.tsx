'use client';
import { useEffect, useRef } from 'react';

const skills = [
  { icon: '⚛️', name: 'React', level: 90 },
  { icon: '▲', name: 'Next.js', level: 85 },
  { icon: '🔷', name: 'TypeScript', level: 80 },
  { icon: '🟢', name: 'Node.js', level: 85 },
  { icon: '🍃', name: 'MongoDB', level: 80 },
  { icon: '💜', name: 'Redux', level: 75 },
  { icon: '🎨', name: 'Tailwind', level: 90 },
  { icon: '🟡', name: 'JavaScript', level: 88 },
];

export default function SkillsSection() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('skill-visible');
      }),
      { threshold: 0.1 }
    );
    cardsRef.current?.querySelectorAll('.skill-card').forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <section style={{ padding: '60px 0', maxWidth: 900, margin: '0 auto', paddingLeft: 24, paddingRight: 24, position: 'relative', zIndex: 1 }}>
      <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, color: 'var(--violet)', textTransform: 'uppercase', marginBottom: 8 }}>expertise</p>
      <h2 style={{
        fontSize: 28, fontWeight: 800, letterSpacing: -1, marginBottom: 8,
        background: 'linear-gradient(135deg,#F1F5F9,#C4B5FD)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
      }}>Skills & Technologies</h2>
      <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 36 }}>Technologies I work with daily</p>

      <div ref={cardsRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(140px,1fr))', gap: 12 }}>
        {skills.map((s, i) => (
          <div key={s.name} className="skill-card" style={{
            padding: 16, borderRadius: 12,
            background: 'var(--surface)', border: '1px solid var(--border)',
            display: 'flex', flexDirection: 'column', gap: 8,
            opacity: 0, transform: 'translateY(16px)',
            transition: `opacity 0.5s ${i * 0.07}s, transform 0.5s ${i * 0.07}s`,
          }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = 'rgba(124,58,237,0.4)';
              el.style.background = 'var(--elevated)';
              el.style.transform = 'translateY(-3px)';
              el.style.boxShadow = '0 8px 24px rgba(0,0,0,0.3)';
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = 'var(--border)';
              el.style.background = 'var(--surface)';
              el.style.transform = 'translateY(0)';
              el.style.boxShadow = '';
            }}
          >
            <span style={{ fontSize: 22 }}>{s.icon}</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>{s.name}</span>
            <div style={{ height: 3, background: 'rgba(255,255,255,0.08)', borderRadius: 100, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${s.level}%`, borderRadius: 100, background: 'linear-gradient(90deg,var(--violet),var(--cyan))' }} />
            </div>
          </div>
        ))}
      </div>
      <style>{`.skill-card.skill-visible { opacity: 1 !important; transform: translateY(0) !important; }`}</style>
    </section>
  );
}
