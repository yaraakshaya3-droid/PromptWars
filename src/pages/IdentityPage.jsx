import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { UserCheck, Lock, Save, Copy, Check, CheckSquare, Square, Plus } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { Card, CardHeader } from '../components/common/Card';
import { Badge } from '../components/common/StatusBits';

export function IdentityPage() {
  const { user, roles, unlocks, updateIdentity, busy } = useCareer();
  const profile = user?.profile || {};
  const identity = user?.identity || {};

  const unlocked = Boolean(unlocks?.identityAndOpportunities?.unlocked);

  const [headline, setHeadline] = useState(identity.headline || '');
  const [summary, setSummary] = useState(identity.summary || '');
  const [customBullets, setCustomBullets] = useState(identity.customBullets || []);
  const [newBullet, setNewBullet] = useState('');
  const [checklist, setChecklist] = useState(identity.linkedinChecklist || []);
  const [copied, setCopied] = useState(false);

  if (!unlocked) {
    return (
      <Card style={{ border: '1px dashed rgba(148, 163, 184, 0.35)', padding: 32 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14, maxWidth: 560, margin: '0 auto' }}>
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 16,
              background: 'rgba(148, 163, 184, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Lock size={24} color="#94a3b8" />
          </div>
          <Badge variant="neutral">Stage 4 · Progressive Unlock Required</Badge>
          <h2 style={{ fontSize: 21, fontWeight: 800 }}>Professional Identity is currently locked</h2>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
            {unlocks?.identityAndOpportunities?.reason}
          </p>
          <div style={{ display: 'flex', gap: 10 }}>
            <Link to="/learn" className="btn btn-secondary">
              Demonstrate Skills
            </Link>
            <Link to="/build" className="btn btn-primary">
              Complete a Project
            </Link>
          </div>
        </div>
      </Card>
    );
  }

  // Gather ONLY verified demonstrated skills & completed projects from DB
  const verifiedSkills = Array.from(
    new Set(
      roles.flatMap((r) => (r.skills || []).filter((s) => s.status === 'demonstrated').map((s) => s.name))
    )
  );
  const completedProjects = roles.flatMap((r) =>
    (r.projects || [])
      .filter((p) => p.status === 'Completed')
      .map((p) => ({ ...p, roleTitle: r.title }))
  );

  const handleSave = async (e) => {
    e.preventDefault();
    await updateIdentity({ headline, summary, customBullets, linkedinChecklist: checklist });
  };

  const toggleCheck = async (id) => {
    const next = checklist.map((c) => (c.id === id ? { ...c, done: !c.done } : c));
    setChecklist(next);
    await updateIdentity({ headline, summary, customBullets, linkedinChecklist: next });
  };

  const plainResume = [
    profile.name.toUpperCase(),
    headline || `${profile.degree} ${profile.branch} Student`,
    `${profile.email}${profile.githubUsername ? ` | github.com/${profile.githubUsername}` : ''}`,
    '',
    'SUMMARY',
    summary || 'Add your professional summary.',
    '',
    'EDUCATION',
    `${profile.degree} ${profile.branch} · ${profile.college} (${profile.year})`,
    '',
    'VERIFIED SKILLS (DEMONSTRATED VIA ASSESSMENTS)',
    verifiedSkills.join(' • ') || 'None yet',
    '',
    'COMPLETED PROJECTS',
    ...completedProjects.map((p) => `- ${p.title} [${p.roleTitle}]: ${p.summary}`),
    '',
    'ACHIEVEMENTS',
    ...customBullets.map((b) => `- ${b}`),
  ].join('\n');

  const copyResume = async () => {
    await navigator.clipboard.writeText(plainResume);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Card>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 14 }}>
          <div>
            <Badge variant="blue">Block 6 · Professional Identity</Badge>
            <h2 style={{ fontSize: 20, fontWeight: 800, marginTop: 8 }}>
              Verified Resume, Portfolio & LinkedIn Builder
            </h2>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
              Populated strictly from your {verifiedSkills.length} demonstrated skill(s) and {completedProjects.length} completed project(s).
            </p>
          </div>
          <button type="button" className="btn btn-primary" onClick={copyResume}>
            {copied ? <Check size={15} /> : <Copy size={15} />}
            <span>{copied ? 'Copied Resume!' : 'Copy Resume Text'}</span>
          </button>
        </div>
      </Card>

      <div className="grid grid-2" style={{ alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <Card>
            <CardHeader icon={UserCheck} title="Edit Resume Details" />
            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
              <div>
                <label className="field-label">Resume & LinkedIn Headline</label>
                <input
                  className="input"
                  placeholder={`e.g., ${roles[0]?.title || 'Software Engineer'} Candidate`}
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                />
              </div>
              <div>
                <label className="field-label">Professional Summary</label>
                <textarea
                  className="textarea"
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                />
              </div>
              <div>
                <label className="field-label">Real Achievement Bullets</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 8 }}>
                  {customBullets.map((b, idx) => (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 8, background: 'rgba(9,14,30,0.7)' }}>
                      <span style={{ fontSize: 13 }}>• {b}</span>
                      <button
                        type="button"
                        style={{ background: 'transparent', border: 'none', color: '#fda4af' }}
                        onClick={() => setCustomBullets(customBullets.filter((_, i) => i !== idx))}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    className="input"
                    placeholder="Add real measurable outcome..."
                    value={newBullet}
                    onChange={(e) => setNewBullet(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      if (!newBullet.trim()) return;
                      setCustomBullets([...customBullets, newBullet.trim()]);
                      setNewBullet('');
                    }}
                  >
                    <Plus size={14} /> Add
                  </button>
                </div>
              </div>
              <button type="submit" className="btn btn-primary" disabled={busy}>
                <Save size={15} /> Save Identity
              </button>
            </form>
          </Card>

          <Card>
            <CardHeader icon={UserCheck} title="LinkedIn Checklist" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {checklist.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleCheck(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 12px',
                    borderRadius: 10,
                    textAlign: 'left',
                    background: item.done ? 'rgba(16, 185, 129, 0.08)' : 'rgba(9, 14, 30, 0.7)',
                    border: item.done ? '1px solid rgba(16, 185, 129, 0.28)' : '1px solid var(--border-subtle)',
                    color: '#fff',
                    fontSize: 13,
                  }}
                >
                  {item.done ? <CheckSquare size={16} color="#34d399" /> : <Square size={16} color="#64748b" />}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Live Verified ATS Preview */}
        <Card>
          <Badge variant="purple" style={{ marginBottom: 12 }}>Verified Resume Preview</Badge>
          <div style={{ background: '#f8fafc', color: '#0f172a', borderRadius: 12, padding: 22, fontSize: 12.5, lineHeight: 1.55, marginTop: 12 }}>
            <div style={{ borderBottom: '2px solid #1e293b', paddingBottom: 8, marginBottom: 10 }}>
              <div style={{ fontSize: 19, fontWeight: 800 }}>{profile.name}</div>
              <div style={{ fontWeight: 600, color: '#4338ca' }}>{headline || `${profile.degree} ${profile.branch} Student`}</div>
              <div style={{ fontSize: 11.5, color: '#475569' }}>{profile.email}</div>
            </div>
            <div style={{ marginBottom: 10 }}>
              <strong>SUMMARY</strong>
              <p>{summary || 'Write your summary on the left.'}</p>
            </div>
            <div style={{ marginBottom: 10 }}>
              <strong>VERIFIED SKILLS</strong>
              <p>{verifiedSkills.join(' • ') || 'Demonstrate skills via quizzes to list them here.'}</p>
            </div>
            <div style={{ marginBottom: 10 }}>
              <strong>COMPLETED PROJECTS</strong>
              {completedProjects.map((p) => (
                <div key={p.id}>• <strong>{p.title}</strong> ({p.roleTitle}) — {p.summary}</div>
              ))}
            </div>
            {customBullets.length > 0 && (
              <div>
                <strong>ACHIEVEMENTS</strong>
                {customBullets.map((b, i) => (
                  <div key={i}>• {b}</div>
                ))}
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
