import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layers, Plus, Trash2, ArrowRight, Check } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { ROLE_CATALOG } from '../config/careerBlocks';
import { Card, CardHeader } from '../components/common/Card';
import { ProgressBar } from '../components/common/ProgressBar';
import { Badge, EmptyState } from '../components/common/StatusBits';

export function RolesPage() {
  const { roles, addRole, deleteRole, setActiveRoleId, busy } = useCareer();
  const [customRole, setCustomRole] = useState('');

  const handleAddRole = async (title) => {
    if (!title.trim()) return;
    await addRole(title.trim());
    setCustomRole('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <Card>
        <CardHeader
          icon={Layers}
          title="My Career Roles"
          subtitle="Prepare for multiple roles simultaneously—each has its own isolated roadmap, skills, quizzes, projects, and progress sheet."
        />

        {roles.length === 0 ? (
          <EmptyState
            icon={Layers}
            title="No career roles active"
            description="Select one or more roles below to generate personalized roadmaps."
          />
        ) : (
          <div className="grid grid-3">
            {roles.map((role) => {
              const p = role.progress || {};
              return (
                <div
                  key={role.id}
                  className="glass-card"
                  style={{
                    padding: 18,
                    background: 'rgba(9, 14, 30, 0.72)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <Badge variant="purple">{p.readinessScore || 0}% Ready</Badge>
                      <button
                        className="btn btn-ghost btn-sm"
                        disabled={busy}
                        onClick={() => {
                          if (window.confirm(`Remove ${role.title} and its role-specific progress?`)) {
                            deleteRole(role.id);
                          }
                        }}
                        title="Remove role"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>{role.title}</h3>
                    <ProgressBar value={p.readinessScore || 0} height={7} />
                    <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 10 }}>
                      • {p.demonstratedSkills || 0}/{p.totalSkills || 0} skills demonstrated
                      <br />• {p.lessonsCompleted || 0}/{p.totalLessons || 0} lessons completed
                      <br />• {p.projectsCompleted || 0} projects · {p.applicationsCount || 0} applications
                    </div>
                  </div>
                  <Link
                    to={`/roles/${role.id}`}
                    onClick={() => setActiveRoleId(role.id)}
                    className="btn btn-primary btn-sm"
                  >
                    Open {role.title} Dashboard <ArrowRight size={14} />
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      <Card>
        <CardHeader
          icon={Plus}
          title="Add Another Career Role"
          subtitle="Pick from the catalog or enter a custom role title"
        />
        <div className="grid grid-3" style={{ gap: 12, marginBottom: 16 }}>
          {ROLE_CATALOG.map((item) => {
            const exists = roles.some((r) => r.title.toLowerCase() === item.title.toLowerCase());
            return (
              <div
                key={item.id}
                style={{
                  padding: 14,
                  borderRadius: 12,
                  background: 'rgba(9, 14, 30, 0.72)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14.5 }}>{item.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{item.summary}</div>
                </div>
                <button
                  type="button"
                  disabled={exists || busy}
                  onClick={() => handleAddRole(item.title)}
                  className={`btn btn-sm ${exists ? 'btn-secondary' : 'btn-primary'}`}
                >
                  {exists ? (
                    <>
                      <Check size={14} /> Added
                    </>
                  ) : (
                    <>
                      <Plus size={14} /> Add Role
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAddRole(customRole);
          }}
          style={{ display: 'flex', gap: 10, maxWidth: 460 }}
        >
          <input
            className="input"
            placeholder="Custom role title (e.g., Cloud Engineer)"
            value={customRole}
            onChange={(e) => setCustomRole(e.target.value)}
          />
          <button type="submit" className="btn btn-primary" disabled={busy}>
            Add Custom Role
          </button>
        </form>
      </Card>
    </div>
  );
}
