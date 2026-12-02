import React from 'react';

export function Card({ children, className = '', interactive = false, style = {}, ...props }) {
  return (
    <div
      className={`glass-card ${interactive ? 'interactive' : ''} ${className}`}
      style={{ padding: '20px', ...style }}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action, icon: Icon }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: '12px',
        marginBottom: '16px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
        {Icon && (
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              background: 'var(--gradient-soft)',
              border: '1px solid var(--border-accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#93c5fd',
              flexShrink: 0,
            }}
          >
            <Icon size={17} />
          </div>
        )}
        <div style={{ minWidth: 0 }}>
          <h3 style={{ fontSize: '15.5px', fontWeight: 700, color: 'var(--text-primary)' }}>{title}</h3>
          {subtitle && (
            <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: 2 }}>{subtitle}</p>
          )}
        </div>
      </div>
      {action && <div style={{ flexShrink: 0 }}>{action}</div>}
    </div>
  );
}
