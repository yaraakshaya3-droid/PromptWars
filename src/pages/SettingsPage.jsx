import React from 'react';
import { Settings, ShieldCheck, HardDrive, LogOut } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { Card, CardHeader } from '../components/common/Card';
import { Badge } from '../components/common/StatusBits';

export function SettingsPage() {
  const { user, meta, isFirebaseConfigured, logout } = useCareer();
  const profile = user?.profile || {};

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Card>
        <CardHeader icon={Settings} title="Account & System Configuration" subtitle="Live diagnostics for Authentication, Firestore, and Gemini API" />
        <div className="grid grid-3" style={{ gap: 12 }}>
          <div style={{ padding: 14, borderRadius: 12, background: 'rgba(9,14,30,0.72)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>Firebase Client Auth</div>
            <Badge variant={isFirebaseConfigured ? 'emerald' : 'amber'}>
              {isFirebaseConfigured ? <ShieldCheck size={12} /> : <HardDrive size={12} />}
              <span>{isFirebaseConfigured ? 'Configured' : 'Local Fallback Active'}</span>
            </Badge>
          </div>
          <div style={{ padding: 14, borderRadius: 12, background: 'rgba(9,14,30,0.72)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>Database Persistence</div>
            <Badge variant={meta?.storageBackend === 'firestore' ? 'emerald' : 'amber'}>
              <span>{meta?.storageBackend === 'firestore' ? 'Cloud Firestore' : 'Express Local DB'}</span>
            </Badge>
          </div>
          <div style={{ padding: 14, borderRadius: 12, background: 'rgba(9,14,30,0.72)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>Gemini Backend Mentor</div>
            <Badge variant={meta?.geminiConfigured ? 'emerald' : 'amber'}>
              <span>{meta?.geminiConfigured ? 'GEMINI_API_KEY Active' : 'Not Configured in .env'}</span>
            </Badge>
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader icon={Settings} title="Signed-In Student" />
        <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div><strong style={{ color: '#fff' }}>Name:</strong> {profile.name}</div>
          <div><strong style={{ color: '#fff' }}>Email:</strong> {profile.email}</div>
          <div><strong style={{ color: '#fff' }}>Education:</strong> {profile.degree} {profile.branch} · {profile.college} ({profile.year})</div>
          <div><strong style={{ color: '#fff' }}>Language Preference:</strong> {profile.learningLanguage}</div>
        </div>
        <div style={{ marginTop: 18 }}>
          <button type="button" className="btn btn-danger" onClick={logout}>
            <LogOut size={15} /> Logout of CareerOS
          </button>
        </div>
      </Card>
    </div>
  );
}
