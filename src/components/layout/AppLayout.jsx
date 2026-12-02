import React, { useState } from 'react';
import { AlertCircle, X } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { useCareer } from '../../context/CareerContext';

export function AppLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { error, clearError } = useCareer();

  return (
    <div className="app-shell">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-wrapper">
        <Topbar onOpenMenu={() => setSidebarOpen(true)} />
        <main className="page-content animate-in">
          {error && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                padding: '12px 16px',
                borderRadius: 12,
                background: 'rgba(244, 63, 94, 0.14)',
                border: '1px solid rgba(244, 63, 94, 0.35)',
                color: '#fecdd3',
                fontSize: 13.5,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <AlertCircle size={17} color="#fda4af" />
                <span>{error}</span>
              </div>
              <button className="btn btn-ghost btn-sm" onClick={clearError} aria-label="Dismiss error">
                <X size={15} />
              </button>
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}
