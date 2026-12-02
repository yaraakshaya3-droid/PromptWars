import React from 'react';

export function Badge({ children, variant = 'neutral' }) {
  return <span className={`badge badge-${variant}`}>{children}</span>;
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div
      style={{
        padding: '38px 20px',
        textAlign: 'center',
        border: '1px dashed rgba(148, 163, 184, 0.24)',
        borderRadius: 'var(--radius-lg)',
        background: 'rgba(15, 23, 46, 0.35)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10,
      }}
    >
      {Icon && (
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: 'var(--gradient-soft)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#93c5fd',
          }}
        >
          <Icon size={20} />
        </div>
      )}
      <h4 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)' }}>{title}</h4>
      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', maxWidth: 420 }}>{description}</p>
      {action && <div style={{ marginTop: 6 }}>{action}</div>}
    </div>
  );
}

export function SampleDataBanner({ text }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 14px',
        borderRadius: 'var(--radius-md)',
        background: 'rgba(245, 158, 11, 0.1)',
        border: '1px solid rgba(245, 158, 11, 0.28)',
        color: '#fde68a',
        fontSize: '12.5px',
      }}
    >
      <span className="badge badge-amber">Sample Data</span>
      <span>{text}</span>
    </div>
  );
}
