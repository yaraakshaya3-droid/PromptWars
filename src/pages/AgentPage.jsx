import React, { useState } from 'react';
import { Bot, Send, RotateCcw, Sparkles, Info, Cpu } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/StatusBits';

const MENTOR_PROMPTS = [
  'What should I learn next in my active role?',
  'Explain my current skill topic in simple beginner terms',
  'Quiz me on my weak topics and check my understanding',
  'How ready am I for technical interviews right now?',
];

export function AgentPage() {
  const { user, roles, activeRole, setActiveRoleId, mentorChats, meta, askMentor, clearMentorChats, busy } = useCareer();
  const [input, setInput] = useState('');
  const [localErr, setLocalErr] = useState('');

  const handleSend = async (promptText) => {
    const text = (promptText ?? input).trim();
    if (!text || busy) return;
    setLocalErr('');
    if (promptText === undefined) setInput('');
    try {
      await askMentor(text, activeRole?.id);
    } catch (err) {
      setLocalErr(err.message || 'AI mentor request failed.');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: 12,
          padding: '13px 16px',
          borderRadius: 14,
          background: meta?.geminiConfigured ? 'rgba(16, 185, 129, 0.12)' : 'rgba(245, 158, 11, 0.12)',
          border: meta?.geminiConfigured ? '1px solid rgba(16, 185, 129, 0.35)' : '1px solid rgba(245, 158, 11, 0.35)',
        }}
      >
        <Info size={18} color={meta?.geminiConfigured ? '#6ee7b7' : '#fde68a'} style={{ flexShrink: 0, marginTop: 2 }} />
        <div style={{ fontSize: 13 }}>
          {meta?.geminiConfigured ? (
            <>
              <strong>Gemini AI Connected (Secure Backend):</strong> Responses are generated live via Express using your real profile, role progress, quiz attempts, and roadmap. Chat history persists across sessions.
            </>
          ) : (
            <>
              <strong>GEMINI_API_KEY not set in .env yet:</strong> Showing honest rule-based fallback guidance from your saved database records. Add <code>GEMINI_API_KEY</code> to <code>.env</code> on the backend to unlock full Gemini mentoring.
            </>
          )}
        </div>
      </div>

      <div className="agent-layout">
        <Card style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Bot size={20} color="#fff" />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <h3 style={{ fontSize: 16, fontWeight: 800 }}>Block 8 · AI Career Mentor</h3>
                  <Badge variant={meta?.geminiConfigured ? 'emerald' : 'amber'}>
                    {meta?.geminiConfigured ? 'Gemini Live' : 'Fallback Mode'}
                  </Badge>
                </div>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                  Active Role Context: {activeRole?.title || 'General'}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              {roles.length > 0 && (
                <select
                  className="select"
                  style={{ width: 'auto', padding: '5px 10px', fontSize: 12 }}
                  value={activeRole?.id || ''}
                  onChange={(e) => setActiveRoleId(e.target.value)}
                >
                  {roles.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.title}
                    </option>
                  ))}
                </select>
              )}
              <button type="button" className="btn btn-secondary btn-sm" onClick={clearMentorChats} disabled={busy}>
                <RotateCcw size={14} /> Clear
              </button>
            </div>
          </div>

          <div
            style={{
              height: 400,
              overflowY: 'auto',
              padding: 14,
              borderRadius: 14,
              background: 'rgba(6, 9, 20, 0.72)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            {mentorChats.length === 0 ? (
              <div style={{ margin: 'auto', textAlign: 'center', maxWidth: 420, color: 'var(--text-secondary)', fontSize: 13.5 }}>
                Ask your AI Career Mentor anything about {activeRole?.title || 'your career journey'}. Every message is saved to your account.
              </div>
            ) : (
              mentorChats.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <div
                    key={msg.id}
                    style={{
                      alignSelf: isUser ? 'flex-end' : 'flex-start',
                      maxWidth: '85%',
                      padding: '12px 14px',
                      borderRadius: 14,
                      background: isUser ? 'var(--gradient-primary)' : 'rgba(21, 32, 64, 0.9)',
                      border: isUser ? 'none' : '1px solid var(--border-subtle)',
                      color: '#fff',
                    }}
                  >
                    <div style={{ fontSize: 11, opacity: 0.8, marginBottom: 4, fontWeight: 700 }}>
                      {isUser ? user?.profile?.name || 'You' : msg.provider || 'AI Mentor'} ·{' '}
                      {new Date(msg.timestamp).toLocaleTimeString()}
                    </div>
                    <div style={{ whiteSpace: 'pre-line', fontSize: 13.5, lineHeight: 1.55 }}>{msg.text}</div>
                  </div>
                );
              })
            )}
          </div>

          {localErr && <div style={{ fontSize: 13, color: '#fda4af' }}>{localErr}</div>}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {MENTOR_PROMPTS.map((q) => (
              <button key={q} type="button" className="btn btn-secondary btn-sm" onClick={() => handleSend(q)} disabled={busy}>
                <Sparkles size={13} color="#a78bfa" /> {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            style={{ display: 'flex', gap: 10 }}
          >
            <input
              className="input"
              placeholder="Ask a doubt, request a mini-quiz, or plan your next step..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="btn btn-primary" disabled={busy}>
              <Send size={15} /> {busy ? 'Thinking...' : 'Send'}
            </button>
          </form>
        </Card>

        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <Cpu size={17} color="#93c5fd" />
            <h3 style={{ fontSize: 15.5, fontWeight: 700 }}>Live Context Read by Mentor</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
            <div style={{ padding: 10, borderRadius: 10, background: 'rgba(9,14,30,0.7)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Student</div>
              <div style={{ fontWeight: 700 }}>{user?.profile?.name}</div>
            </div>
            <div style={{ padding: 10, borderRadius: 10, background: 'rgba(9,14,30,0.7)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Active Role & Readiness</div>
              <div style={{ fontWeight: 700 }}>
                {activeRole ? `${activeRole.title} (${activeRole.progress?.readinessScore || 0}%)` : 'None'}
              </div>
            </div>
            <div style={{ padding: 10, borderRadius: 10, background: 'rgba(9,14,30,0.7)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Skills Demonstrated</div>
              <div style={{ fontWeight: 700 }}>
                {activeRole ? `${activeRole.progress?.demonstratedSkills || 0}/${activeRole.progress?.totalSkills || 0}` : '0'}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
