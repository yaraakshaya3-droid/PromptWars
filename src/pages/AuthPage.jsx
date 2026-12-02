import React, { useState } from 'react';
import { Sparkles, UserPlus, LogIn, KeyRound, ArrowRight, ShieldCheck, HardDrive } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { Badge } from '../components/common/StatusBits';

export function AuthPage() {
  const { register, login, resetPassword, isFirebaseConfigured, health } = useCareer();
  const [mode, setMode] = useState('register'); // 'register' | 'login' | 'reset'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState('');
  const [notice, setNotice] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    setNotice('');
    setSubmitting(true);
    try {
      if (mode === 'register') {
        await register({ name, email, password });
      } else if (mode === 'login') {
        await login({ email, password });
      } else if (mode === 'reset') {
        await resetPassword(email);
        setNotice('Password reset link sent to your email. Check your inbox.');
      }
    } catch (err) {
      setLocalError(err.message || 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '28px 18px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 1020,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 28,
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="brand-logo" style={{ width: 46, height: 46 }}>
              <Sparkles size={22} />
            </div>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, color: '#fff' }}>CareerOS</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                AI-Powered Personal Career Mentor
              </div>
            </div>
          </div>

          <h1 style={{ fontSize: 'clamp(26px, 3.6vw, 38px)', fontWeight: 800, lineHeight: 1.15, color: '#fff' }}>
            From zero or existing knowledge to job-ready.
          </h1>
          <p style={{ fontSize: 14.5, color: 'var(--text-secondary)', maxWidth: 470 }}>
            Register with a completely clean dashboard. Choose multiple target roles, follow personalized
            roadmaps, learn through verified resources, prove skills via quizzes, and unlock projects,
            resumes, and job readiness as you progress.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <Badge variant={isFirebaseConfigured ? 'emerald' : 'amber'}>
              {isFirebaseConfigured ? <ShieldCheck size={12} /> : <HardDrive size={12} />}
              <span>
                {isFirebaseConfigured
                  ? 'Firebase Authentication & Firestore Active'
                  : 'Local Express Fallback (Add Firebase keys in .env for Cloud Auth & Firestore)'}
              </span>
            </Badge>
            {health.online && (
              <Badge variant={health.geminiConfigured ? 'purple' : 'neutral'}>
                {health.geminiConfigured ? 'Gemini Mentor Active' : 'Gemini Key Not Set Yet'}
              </Badge>
            )}
          </div>
        </div>

        <div
          className="glass-card animate-in"
          style={{
            padding: 26,
            border: '1px solid var(--border-accent)',
            background: 'rgba(11, 17, 36, 0.92)',
          }}
        >
          <div style={{ display: 'flex', gap: 6, marginBottom: 18, flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`btn btn-sm ${mode === 'register' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ flex: 1 }}
              onClick={() => {
                setMode('register');
                setLocalError('');
                setNotice('');
              }}
            >
              <UserPlus size={14} /> Register
            </button>
            <button
              type="button"
              className={`btn btn-sm ${mode === 'login' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ flex: 1 }}
              onClick={() => {
                setMode('login');
                setLocalError('');
                setNotice('');
              }}
            >
              <LogIn size={14} /> Login
            </button>
            <button
              type="button"
              className={`btn btn-sm ${mode === 'reset' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => {
                setMode('reset');
                setLocalError('');
                setNotice('');
              }}
            >
              <KeyRound size={14} /> Forgot Password
            </button>
          </div>

          {localError && (
            <div
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                background: 'rgba(244, 63, 94, 0.14)',
                border: '1px solid rgba(244, 63, 94, 0.35)',
                color: '#fda4af',
                fontSize: 13,
                marginBottom: 14,
              }}
            >
              {localError}
            </div>
          )}

          {notice && (
            <div
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                background: 'rgba(16, 185, 129, 0.14)',
                border: '1px solid rgba(16, 185, 129, 0.35)',
                color: '#6ee7b7',
                fontSize: 13,
                marginBottom: 14,
              }}
            >
              {notice}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
            {mode === 'register' && (
              <div>
                <label className="field-label">Full Name</label>
                <input
                  className="input"
                  required
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            )}

            <div>
              <label className="field-label">Email Address</label>
              <input
                className="input"
                type="email"
                required
                placeholder="you@college.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {mode !== 'reset' && (
              <div>
                <label className="field-label">Password (min 6 characters)</label>
                <input
                  className="input"
                  type="password"
                  required
                  minLength={6}
                  placeholder="••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            )}

            <button type="submit" className="btn btn-primary" disabled={submitting} style={{ marginTop: 4 }}>
              <span>
                {submitting
                  ? 'Please wait...'
                  : mode === 'register'
                  ? 'Create Account & Start Empty Dashboard'
                  : mode === 'login'
                  ? 'Sign In to CareerOS'
                  : 'Send Password Reset Email'}
              </span>
              <ArrowRight size={15} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
