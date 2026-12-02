import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Code2, Lock, Plus, ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { Card, CardHeader } from '../components/common/Card';
import { Badge, EmptyState } from '../components/common/StatusBits';
import { Modal } from '../components/common/Modal';

export function BuildPage() {
  const { roles, activeRole, setActiveRoleId, unlocks, addProject, updateProject, busy } = useCareer();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ title: '', summary: '', repoUrl: '', demoUrl: '', status: 'In Progress' });

  const unlocked = Boolean(unlocks?.buildShowcase?.unlocked);

  if (!unlocked) {
    return (
      <Card style={{ border: '1px dashed rgba(148, 163, 184, 0.35)', padding: 32 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14, maxWidth: 540, margin: '0 auto' }}>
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
          <Badge variant="neutral">Stage 3 · Progressive Unlock Required</Badge>
          <h2 style={{ fontSize: 21, fontWeight: 800 }}>Build & Showcase is currently locked</h2>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
            {unlocks?.buildShowcase?.reason ||
              'Demonstrate at least 2 skills by completing lessons and passing skill quizzes (>=70%) to unlock skill-matched project builds.'}
          </p>
          <Link to="/learn" className="btn btn-primary">
            Go to Learning Centre & Demonstrate Skills
          </Link>
        </div>
      </Card>
    );
  }

  if (!activeRole) {
    return (
      <EmptyState
        icon={Code2}
        title="No role selected"
        description="Add a career role to build projects."
        action={
          <Link to="/roles" className="btn btn-primary btn-sm">
            My Career Roles
          </Link>
        }
      />
    );
  }

  const demonstratedSkills = (activeRole.skills || []).filter((s) => s.status === 'demonstrated');
  const recommendedIdeas = demonstratedSkills
    .filter((s) => s.miniProject)
    .map((s) => ({
      skillName: s.name,
      title: s.miniProject.title,
      goal: s.miniProject.goal,
    }));

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    await addProject(activeRole.id, {
      ...form,
      skillsUsed: demonstratedSkills.map((s) => s.name),
    });
    setForm({ title: '', summary: '', repoUrl: '', demoUrl: '', status: 'In Progress' });
    setModalOpen(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Card>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 14 }}>
          <div>
            <Badge variant="purple">Block 4 · Build & Showcase</Badge>
            <h2 style={{ fontSize: 20, fontWeight: 800, marginTop: 8 }}>
              Skill-Matched Projects for {activeRole.title}
            </h2>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
              Recommended from your demonstrated skills:{' '}
              <strong>{demonstratedSkills.map((s) => s.name).join(', ') || 'None in this role yet'}</strong>
            </p>
          </div>
          <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
            <Plus size={15} /> Log Project
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
          {roles.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setActiveRoleId(r.id)}
              className={`btn btn-sm ${r.id === activeRole.id ? 'btn-primary' : 'btn-secondary'}`}
            >
              {r.title} ({(r.projects || []).length})
            </button>
          ))}
        </div>
      </Card>

      {/* Recommended Projects Derived Strictly from Demonstrated Skills */}
      {recommendedIdeas.length > 0 && (
        <Card>
          <CardHeader
            icon={Sparkles}
            title="Recommended Projects Based on Your Demonstrated Skills"
            subtitle="Unlocked because you passed quizzes for these skills"
          />
          <div className="grid grid-2">
            {recommendedIdeas.map((idea) => (
              <div
                key={idea.title}
                style={{
                  padding: 15,
                  borderRadius: 12,
                  background: 'rgba(9,14,30,0.72)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ flex: '1 1 240px' }}>
                  <Badge variant="emerald">Earned via {idea.skillName}</Badge>
                  <div style={{ fontWeight: 700, fontSize: 15, marginTop: 6 }}>{idea.title}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 3 }}>{idea.goal}</div>
                </div>
                <button
                  type="button"
                  disabled={busy}
                  className="btn btn-secondary btn-sm"
                  onClick={() =>
                    addProject(activeRole.id, {
                      title: idea.title,
                      summary: idea.goal,
                      skillsUsed: [idea.skillName],
                      status: 'In Progress',
                    })
                  }
                >
                  Start Build
                </button>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Your Real Projects */}
      {(activeRole.projects || []).length === 0 ? (
        <EmptyState
          icon={Code2}
          title={`No projects logged for ${activeRole.title} yet`}
          description="Start one of the skill-matched builds above or log your own GitHub project."
          action={
            <button className="btn btn-primary btn-sm" onClick={() => setModalOpen(true)}>
              Add Project
            </button>
          }
        />
      ) : (
        <div className="grid grid-3">
          {activeRole.projects.map((proj) => (
            <Card key={proj.id} interactive style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <Badge variant={proj.status === 'Completed' ? 'emerald' : 'blue'}>{proj.status}</Badge>
                </div>
                <h4 style={{ fontSize: 15.5, fontWeight: 700 }}>{proj.title}</h4>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>{proj.summary}</p>
                {proj.skillsUsed?.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
                    {proj.skillsUsed.map((sk) => (
                      <span key={sk} className="badge badge-neutral" style={{ fontSize: 11 }}>
                        {sk}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, paddingTop: 10, borderTop: '1px solid var(--border-subtle)' }}>
                {proj.status !== 'Completed' ? (
                  <button
                    type="button"
                    disabled={busy}
                    className="btn btn-primary btn-sm"
                    onClick={() => updateProject(activeRole.id, proj.id, { status: 'Completed' })}
                  >
                    <CheckCircle2 size={14} /> Mark Completed
                  </button>
                ) : (
                  <span style={{ fontSize: 12, color: '#6ee7b7', fontWeight: 600 }}>Verified Build ✓</span>
                )}
                <div style={{ display: 'flex', gap: 6 }}>
                  {proj.repoUrl && (
                    <a href={proj.repoUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                      Repo <ExternalLink size={12} />
                    </a>
                  )}
                  {proj.demoUrl && (
                    <a href={proj.demoUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                      Demo <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={`Log ${activeRole.title} Project`}>
        <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
          <div>
            <label className="field-label">Project Title *</label>
            <input
              className="input"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>
          <div>
            <label className="field-label">Summary</label>
            <textarea
              className="textarea"
              rows={2}
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
            />
          </div>
          <div className="grid grid-2" style={{ gap: 10 }}>
            <div>
              <label className="field-label">GitHub Repo URL</label>
              <input
                className="input"
                placeholder="https://github.com/..."
                value={form.repoUrl}
                onChange={(e) => setForm({ ...form, repoUrl: e.target.value })}
              />
            </div>
            <div>
              <label className="field-label">Live Demo URL</label>
              <input
                className="input"
                placeholder="https://..."
                value={form.demoUrl}
                onChange={(e) => setForm({ ...form, demoUrl: e.target.value })}
              />
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={busy}>
              Save Project
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
