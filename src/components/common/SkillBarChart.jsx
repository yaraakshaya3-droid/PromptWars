import React from 'react';

export function SkillBarChart({ skills = [] }) {
  if (!skills.length) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
      {skills.map((skill) => {
        const current = Math.max(0, Math.min(100, skill.current));
        const target = Math.max(0, Math.min(100, skill.target));
        const gap = Math.max(0, target - current);

        return (
          <div key={skill.id}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 6,
                fontSize: '12.5px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{skill.name}</span>
                <span className="badge badge-neutral" style={{ padding: '2px 7px', fontSize: '10.5px' }}>
                  {skill.category}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '12px' }}>
                <span style={{ color: '#93c5fd', fontWeight: 700 }}>{current}%</span>
                <span style={{ color: 'var(--text-muted)' }}>Target {target}%</span>
                {gap > 0 ? (
                  <span style={{ color: '#fcd34d', fontWeight: 600 }}>-{gap}% gap</span>
                ) : (
                  <span style={{ color: '#6ee7b7', fontWeight: 600 }}>Target met</span>
                )}
              </div>
            </div>
            <div
              style={{
                position: 'relative',
                height: 10,
                borderRadius: 999,
                background: 'rgba(148, 163, 184, 0.12)',
                overflow: 'hidden',
              }}
            >
              {/* Target marker band */}
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: `${target}%`,
                  background: 'rgba(139, 92, 246, 0.18)',
                  borderRight: '2px solid rgba(196, 181, 253, 0.8)',
                }}
              />
              {/* Current proficiency */}
              <div
                style={{
                  position: 'relative',
                  height: '100%',
                  width: `${current}%`,
                  borderRadius: 999,
                  background: 'var(--gradient-primary)',
                  transition: 'width 0.35s ease',
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
