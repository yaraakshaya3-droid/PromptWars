import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  Square,
  Code2,
  Briefcase,
  BarChart3,
  History,
  Plus,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { Card, CardHeader } from '../components/common/Card';
import { ProgressBar } from '../components/common/ProgressBar';
import { Badge, EmptyState } from '../components/common/StatusBits';

export function RoleDashboardPage() {
  const { roleId } = useParams();
  const {
    roles,
    history,
    setActiveRoleId,
    addProject,
    addApplication,
    updateInterview,
    busy,
  } = useCareer();

  const role = roles.find((r) => r.id === roleId);
  const [tab, setTab] = useState('roadmap'); // roadmap | projects | interview | progress | history
  const [projTitle, setProjTitle] = useState('');
  const [projSummary, setProjSummary] = useState('');
  const [appCompany, setAppCompany] = useState('');
  const [appPos, setAppPos] = useState('');

  useEffect(() => {
    if (roleId) setActiveRoleId(roleId);
  }, [roleId, setActiveRoleId]);

  if (!role) {
    return (
      <EmptyState
        icon={BookOpen}
        title="Career role not found"
        description="This role may have been removed. Return to My Career Roles to select or add one."
        action={
          <Link to="/roles" className="btn btn-primary btn-sm">
            Go to My Career Roles
          </Link>
        }
      />
    );
  }

  const p = role.progress || {};
  const roleHistory = history.filter((h) => h.roleId === role.id);
  const demonstratedSkills = (role.skills || []).filter((s) => s.status === 'demonstrated');

  const handleToggleInterview = async (id) => {
    const next = (role.interviewPrep || []).map((item) =>
      item.id === id ? { ...item, done: !item.done } : item
    );
    await updateInterview(role.id, next);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Role Header */}
      <Card style={{ border: '1px solid var(--border-accent)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16, alignItems: 'center' }}>
          <div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
              <Badge variant="purple">Role Dashboard</Badge>
              <Badge variant="blue">Est. {role.estimatedDays || 14} days @ {role.dailyStudyHours || 2}h/day</Badge>
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 800 }}>{role.title}</h2>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
              Isolated roadmap, skills, lessons, quizzes, projects, interview prep, progress sheet, and history for {role.title}.
            </p>
          </div>
          <div style={{ minWidth: 220 }}>
            <ProgressBar value={p.readinessScore || 0} label="Role Readiness" showLabel height={9} />
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 18 }}>
          {[
            { id: 'roadmap', label: `Roadmap & Skills (${p.totalSkills || 0})` },
            { id: 'projects', label: `Projects (${p.projectsCount || 0})` },
            { id: 'interview', label: `Interview & Applications (${p.applicationsCount || 0})` },
            { id: 'progress', label: 'Role Progress Sheet' },
            { id: 'history', label: `Role History (${roleHistory.length})` },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`btn btn-sm ${tab === t.id ? 'btn-primary' : 'btn-secondary'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </Card>

      {tab === 'roadmap' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {(role.skills || []).map((skill) => {
            const doneTopics = (skill.topics || []).filter((t) => t.completed).length;
            const totalTopics = (skill.topics || []).length;
            const pct = totalTopics ? Math.round((doneTopics / totalTopics) * 100) : 0;

            return (
              <Card key={skill.id} interactive>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>
                  <div style={{ flex: '1 1 360px' }}>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                      <Badge variant="blue">{skill.phaseTitle}</Badge>
                      <Badge
                        variant={
                          skill.status === 'demonstrated'
                            ? 'emerald'
                            : skill.status === 'learning'
                            ? 'purple'
                            : 'neutral'
                        }
                      >
                        {skill.status === 'demonstrated'
                          ? 'Demonstrated'
                          : skill.status === 'learning'
                          ? 'Learning'
                          : 'Not Started'}
                      </Badge>
                      {skill.alreadyFamiliar && <Badge variant="amber">Existing Knowledge</Badge>}
                      {skill.bestQuizScore !== null && skill.bestQuizScore !== undefined && (
                        <Badge variant={skill.bestQuizScore >= 70 ? 'emerald' : 'rose'}>
                          Quiz Best: {skill.bestQuizScore}%
                        </Badge>
                      )}
                    </div>
                    <h3 style={{ fontSize: 17, fontWeight: 700 }}>{skill.name}</h3>
                    <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
                      <strong>Learn first:</strong> {skill.whatFirst}
                    </p>
                    <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 3 }}>
                      <strong>Why needed:</strong> {skill.whyNeeded}
                    </p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 200 }}>
                    <ProgressBar value={pct} label={`${doneTopics}/${totalTopics} Topics`} showLabel height={7} />
                    <Link to={`/roles/${role.id}/skills/${skill.id}`} className="btn btn-primary btn-sm">
                      <BookOpen size={14} /> Open Skill Learning Page <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {tab === 'projects' && (
        <Card>
          <CardHeader
            icon={Code2}
            title={`${role.title} Projects`}
            subtitle={
              demonstratedSkills.length
                ? `Built from demonstrated skills: ${demonstratedSkills.map((s) => s.name).join(', ')}`
                : 'Demonstrate at least 1 skill via quiz to unlock skill-matched project ideas, or log a project below.'
            }
          />
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!projTitle.trim()) return;
              await addProject(role.id, {
                title: projTitle,
                summary: projSummary,
                skillsUsed: demonstratedSkills.map((s) => s.name),
                status: 'In Progress',
              });
              setProjTitle('');
              setProjSummary('');
            }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}
          >
            <input
              className="input"
              style={{ flex: '1 1 200px' }}
              placeholder="Project title..."
              value={projTitle}
              onChange={(e) => setProjTitle(e.target.value)}
            />
            <input
              className="input"
              style={{ flex: '2 1 260px' }}
              placeholder="Short summary..."
              value={projSummary}
              onChange={(e) => setProjSummary(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-sm" disabled={busy}>
              <Plus size={14} /> Add Project
            </button>
          </form>

          {(role.projects || []).length === 0 ? (
            <EmptyState
              icon={Code2}
              title="No projects for this role yet"
              description="Projects appear here as you build them from demonstrated skills."
            />
          ) : (
            <div className="grid grid-2">
              {role.projects.map((proj) => (
                <div
                  key={proj.id}
                  style={{
                    padding: 14,
                    borderRadius: 12,
                    background: 'rgba(9, 14, 30, 0.72)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <strong style={{ fontSize: 15 }}>{proj.title}</strong>
                    <Badge variant={proj.status === 'Completed' ? 'emerald' : 'blue'}>{proj.status}</Badge>
                  </div>
                  <p style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>{proj.summary}</p>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      {tab === 'interview' && (
        <div className="grid grid-2">
          <Card>
            <CardHeader icon={Briefcase} title="Interview Preparation Checklist" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {(role.interviewPrep || []).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleToggleInterview(item.id)}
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
                  }}
                >
                  {item.done ? <CheckSquare size={16} color="#34d399" /> : <Square size={16} color="#64748b" />}
                  <span>{item.topic}</span>
                </button>
              ))}
            </div>
          </Card>

          <Card>
            <CardHeader icon={Briefcase} title="Role Applications" />
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!appCompany.trim() || !appPos.trim()) return;
                await addApplication(role.id, { company: appCompany, position: appPos, status: 'Applied' });
                setAppCompany('');
                setAppPos('');
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}
            >
              <input
                className="input"
                placeholder="Company name..."
                value={appCompany}
                onChange={(e) => setAppCompany(e.target.value)}
              />
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  className="input"
                  placeholder="Role title..."
                  value={appPos}
                  onChange={(e) => setAppPos(e.target.value)}
                />
                <button type="submit" className="btn btn-primary btn-sm" disabled={busy}>
                  Add
                </button>
              </div>
            </form>
            {(role.applications || []).length === 0 ? (
              <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>No applications tracked for {role.title} yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {role.applications.map((a) => (
                  <div
                    key={a.id}
                    style={{
                      padding: 10,
                      borderRadius: 10,
                      background: 'rgba(9, 14, 30, 0.7)',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13.5 }}>{a.position}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{a.company}</div>
                    </div>
                    <Badge variant="blue">{a.status}</Badge>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      )}

      {tab === 'progress' && (
        <Card>
          <CardHeader icon={BarChart3} title={`${role.title} Progress Sheet`} />
          <div className="grid grid-4">
            <div style={{ padding: 14, borderRadius: 12, background: 'rgba(9,14,30,0.7)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Skills Demonstrated</div>
              <div style={{ fontSize: 22, fontWeight: 800 }}>
                {p.demonstratedSkills || 0}/{p.totalSkills || 0}
              </div>
            </div>
            <div style={{ padding: 14, borderRadius: 12, background: 'rgba(9,14,30,0.7)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Lessons Completed</div>
              <div style={{ fontSize: 22, fontWeight: 800 }}>
                {p.lessonsCompleted || 0}/{p.totalLessons || 0}
              </div>
            </div>
            <div style={{ padding: 14, borderRadius: 12, background: 'rgba(9,14,30,0.7)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Average Quiz Score</div>
              <div style={{ fontSize: 22, fontWeight: 800 }}>
                {p.avgQuizScore !== null && p.avgQuizScore !== undefined ? `${p.avgQuizScore}%` : '—'}
              </div>
            </div>
            <div style={{ padding: 14, borderRadius: 12, background: 'rgba(9,14,30,0.7)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Projects Completed</div>
              <div style={{ fontSize: 22, fontWeight: 800 }}>{p.projectsCompleted || 0}</div>
            </div>
          </div>
        </Card>
      )}

      {tab === 'history' && (
        <Card>
          <CardHeader icon={History} title={`${role.title} Activity History`} />
          {roleHistory.length === 0 ? (
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>No recorded events for this role yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {roleHistory.map((evt) => (
                <div
                  key={evt.id}
                  style={{
                    padding: 12,
                    borderRadius: 10,
                    background: 'rgba(9, 14, 30, 0.7)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 12,
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13.5 }}>{evt.title}</div>
                    {evt.details && <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{evt.details}</div>}
                  </div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <Badge variant="neutral">{evt.type}</Badge>
                    <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                      {new Date(evt.timestamp).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
