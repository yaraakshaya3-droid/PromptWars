import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Lock, Plus, CheckSquare, Square } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { Card, CardHeader } from '../components/common/Card';
import { ProgressBar } from '../components/common/ProgressBar';
import { Badge, EmptyState } from '../components/common/StatusBits';
import { Modal } from '../components/common/Modal';

export function InternshipsPage() {
  const { roles, activeRole, setActiveRoleId, unlocks, addApplication, updateApplication, updateInterview, busy } = useCareer();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ company: '', position: '', location: 'Remote', status: 'Applied', notes: '' });

  const unlocked = Boolean(unlocks?.internshipsAndJobs?.unlocked);

  if (!unlocked) {
    return (
      <Card style={{ border: '1px dashed rgba(148, 163, 184, 0.35)', padding: 32 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14, maxWidth: 560, margin: '0 auto' }}>
          <div style={{ width: 54, height: 54, borderRadius: 16, background: 'rgba(148, 163, 184, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Lock size={24} color="#94a3b8" />
          </div>
          <Badge variant="neutral">Stage 5 · Progressive Unlock Required</Badge>
          <h2 style={{ fontSize: 21, fontWeight: 800 }}>Internships & Jobs is currently locked</h2>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
            {unlocks?.internshipsAndJobs?.reason}
          </p>
          <Link to="/identity" className="btn btn-primary">
            Complete Previous Stages
          </Link>
        </div>
      </Card>
    );
  }

  if (!activeRole) {
    return (
      <EmptyState
        icon={Briefcase}
        title="No role selected"
        description="Add a career role first."
        action={<Link to="/roles" className="btn btn-primary btn-sm">My Career Roles</Link>}
      />
    );
  }

  const p = activeRole.progress || {};
  const handleAddApp = async (e) => {
    e.preventDefault();
    if (!form.company.trim() || !form.position.trim()) return;
    await addApplication(activeRole.id, form);
    setForm({ company: '', position: '', location: 'Remote', status: 'Applied', notes: '' });
    setModalOpen(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Card>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 14 }}>
          <div>
            <Badge variant="emerald">Block 7 · Internships & Jobs</Badge>
            <h2 style={{ fontSize: 20, fontWeight: 800, marginTop: 8 }}>
              {activeRole.title} — Job Readiness & Applications
            </h2>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
              Readiness calculated from real DB records: {p.demonstratedSkills}/{p.totalSkills} skills demonstrated, {p.projectsCompleted} completed projects.
            </p>
          </div>
          <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
            <Plus size={15} /> Track Application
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
              {r.title} ({r.progress?.readinessScore || 0}% Ready)
            </button>
          ))}
        </div>

        <div style={{ marginTop: 14 }}>
          <ProgressBar value={p.readinessScore || 0} label="Calculated Job Readiness Score" showLabel height={8} />
        </div>
      </Card>

      <div className="grid grid-2">
        <Card>
          <CardHeader icon={Briefcase} title="Application Pipeline" />
          {(activeRole.applications || []).length === 0 ? (
            <EmptyState
              icon={Briefcase}
              title="No applications tracked yet"
              description={`Log real internship or job applications for ${activeRole.title}.`}
              action={
                <button className="btn btn-primary btn-sm" onClick={() => setModalOpen(true)}>
                  Add Application
                </button>
              }
            />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {activeRole.applications.map((app) => (
                <div
                  key={app.id}
                  style={{
                    padding: 13,
                    borderRadius: 12,
                    background: 'rgba(9,14,30,0.72)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14.5 }}>{app.position}</div>
                    <div style={{ fontSize: 12.5, color: '#c4b5fd' }}>{app.company} · {app.location}</div>
                  </div>
                  <select
                    className="select"
                    style={{ width: 'auto', padding: '5px 10px', fontSize: 12 }}
                    value={app.status}
                    onChange={(e) => updateApplication(activeRole.id, app.id, { status: e.target.value })}
                  >
                    <option value="Saved">Saved</option>
                    <option value="Applied">Applied</option>
                    <option value="Interviewing">Interviewing</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <CardHeader icon={Briefcase} title="Interview Preparation Checklist" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {(activeRole.interviewPrep || []).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  const next = activeRole.interviewPrep.map((i) =>
                    i.id === item.id ? { ...i, done: !i.done } : i
                  );
                  updateInterview(activeRole.id, next);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 12px',
                  borderRadius: 10,
                  textAlign: 'left',
                  background: item.done ? 'rgba(16, 185, 129, 0.08)' : 'rgba(9,14,30,0.72)',
                  border: item.done ? '1px solid rgba(16, 185, 129, 0.28)' : '1px solid var(--border-subtle)',
                  color: '#fff',
                  fontSize: 13,
                }}
              >
                {item.done ? <CheckSquare size={16} color="#34d399" /> : <Square size={16} color="#64748b" />}
                <span>{item.topic}</span>
              </button>
            ))}
          </div>
        </Card>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={`Track ${activeRole.title} Application`}>
        <form onSubmit={handleAddApp} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
          <div className="grid grid-2" style={{ gap: 10 }}>
            <div>
              <label className="field-label">Company *</label>
              <input className="input" required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
            </div>
            <div>
              <label className="field-label">Position *</label>
              <input className="input" required value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} />
            </div>
          </div>
          <div className="grid grid-2" style={{ gap: 10 }}>
            <div>
              <label className="field-label">Location</label>
              <input className="input" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            </div>
            <div>
              <label className="field-label">Stage</label>
              <select className="select" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option value="Saved">Saved</option>
                <option value="Applied">Applied</option>
                <option value="Interviewing">Interviewing</option>
                <option value="Offer">Offer</option>
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={busy}>Save</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
