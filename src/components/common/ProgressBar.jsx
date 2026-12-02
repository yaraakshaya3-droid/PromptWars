import React from 'react';

export function ProgressBar({ value = 0, height = 8, showLabel = false, label, color }) {
  const clamped = Math.max(0, Math.min(100, value));
  const fillBg = color || 'var(--gradient-primary)';

  return (
    <div style={{ width: '100%' }}>
      {(label || showLabel) && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 6,
            fontSize: '12.5px',
          }}
        >
          <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{label}</span>
          {showLabel && (
            <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{clamped}%</span>
          )}
        </div>
      )}
      <div
        style={{
          width: '100%',
          height,
          borderRadius: 999,
          background: 'rgba(148, 163, 184, 0.14)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${clamped}%`,
            height: '100%',
            borderRadius: 999,
            background: fillBg,
            transition: 'width 0.35s ease',
          }}
        />
      </div>
    </div>
  );
}
