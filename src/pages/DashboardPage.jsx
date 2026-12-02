import React from 'react';
import { Link } from 'react-router-dom';
import {
  Target,
  BookOpen,
  ArrowRight,
  Sparkles,
  Bot,
  Lock,
  CheckCircle2,
  Layers,
  Code2,
  UserCheck,
  Briefcase,
  Award,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { Card, CardHeader } from '../components/common/Card';
import { ProgressBar } from '../components/common/ProgressBar';
import { Badge, EmptyState } from '../components/common/StatusBits';

export function DashboardPage() {
  const { user, roles, unlocks, setActiveRoleId } = useCareer();
  const profile = user?.profile || {};

  // Find the first incomplete skill across the user's primary role as Recommended Next Lesson
  const primaryRole = roles[0] || null;
  const nextSkill =
    primaryRole?.skills?.find((s) => s.status !== 'demonstrated') || primaryRole?.skills?.[0] || null;
  const nextLesson = nextSkill?.topics?.find((t) => !t.completed) || nextSkill?.topics?.[0] || null;

  const currentStageLabel = unlocks?.internshipsAndJobs?.unlocked
    ? 'Stage 5 · Job-Ready & Applying'
    : unlocks?.identityAndOpportunities?.unlocked
    ? 'Stage 4 · Building Professional Identity'
    : unlocks?.buildShowcase?.unlocked
    ? 'Stage 3 · Project Building'
    : unlocks?.skillsPortfolio?.unlocked
    ? 'Stage 2 · Skill Mastery & Portfolio'
    : 'Stage 1 · Core Learning Foundation';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* Welcome & Career Goal Banner */}
      <section
        className="glass-card"
        style={{
          padding: 26,
          background:
            'linear-gradient(135deg, rgba(16, 26, 56, 0.95) 0%, rgba(28, 25, 74, 0.9) 60%, rgba(15, 23, 46, 0.95) 100%)',
          border: '1px solid var(--border-accent)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 20, alignItems: 'center' }}>
          <div style={{ flex: '1 1 460px' }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
              <Badge variant="purple">
                <Sparkles size={12} /> {currentStageLabel}
              </Badge>
              <Badge variant="blue">
                {profile.dailyStudyHours || 2} hrs/day · {profile.learningLanguage || 'English'}
              </Badge>
            </div>
            <h2 style={{ fontSize: 'clamp(22px, 3vw, 28px)', fontWeight: 800, color: '#fff' }}>
              Welcome, {profile.name}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginTop: 6, maxWidth: 640 }}>
              <strong style={{ color: '#c4b5fd' }}>Career Goal:</strong>{' '}
              {profile.targetCareerGoal || `Become job-ready in ${roles.map((r) => r.title).join(', ') || 'your chosen role'}`}
              {profile.college ? ` · ${profile.degree || ''} ${profile.branch || ''} (${profile.college})` : ''}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
              {primaryRole && nextSkill ? (
                <Link to={`/roles/${primaryRole.id}/skills/${nextSkill.id}`} className="btn btn-primary">
                  <BookOpen size={15} />
                  <span>Start Next Skill: {nextSkill.name}</span>
                  <ArrowRight size={15} />
                </Link>
              ) : (
                <Link to="/roles" className="btn btn-primary">
                  <span>Choose a Career Role</span>
                  <ArrowRight size={15} />
                </Link>
              )}
              <Link to="/agent" className="btn btn-secondary">
                <Bot size={15} />
                <span>Ask AI Career Mentor</span>
              </Link>
            </div>
          </div>

          <div
            style={{
              padding: '16px 20px',
              borderRadius: 14,
              background: 'rgba(6, 9, 20, 0.52)',
              border: '1px solid var(--border-subtle)',
              minWidth: 220,
            }}
          >
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>Demonstrated Skills</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#fff' }}>
              {unlocks?.totals?.demonstratedSkills || 0}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
              {unlocks?.totals?.projectsCompleted || 0} projects completed · {roles.length} active role(s)
            </div>
          </div>
        </div>
      </section>

      {/* Initial Stage Core: Recommended Next Lesson + AI Mentor */}
      <div className="grid grid-2">
        <Card>
          <CardHeader
            icon={Target}
            title="Recommended Next Lesson"
            subtitle={primaryRole ? `From ${primaryRole.title} roadmap` : 'Select a role to begin'}
          />
          {primaryRole && nextSkill ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ padding: 14, borderRadius: 12, background: 'rgba(9, 14, 30, 0.72)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <Badge variant="blue">{nextSkill.phaseTitle}</Badge>
                  <Badge variant={nextSkill.status === 'demonstrated' ? 'emerald' : 'neutral'}>
                    {nextSkill.status.replace('_', ' ')}
                  </Badge>
                </div>
                <div style={{ fontSize: 16, fontWeight: 700 }}>{nextSkill.name}</div>
                {nextLesson && (
                  <div style={{ fontSize: 13, color: '#93c5fd', marginTop: 4 }}>
                    Next Topic: {nextLesson.title}
                  </div>
                )}
                <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 6 }}>
                  <strong>Why needed:</strong> {nextSkill.whyNeeded}
                </p>
              </div>
              <Link to={`/roles/${primaryRole.id}/skills/${nextSkill.id}`} className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start' }}>
                Open Skill Learning Page <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            <EmptyState
              icon={Layers}
              title="No active roles yet"
              description="Add a career role to generate your personalized roadmap and first lesson."
              action={
                <Link to="/roles" className="btn btn-primary btn-sm">
                  Add Career Role
                </Link>
              }
            />
          )}
        </Card>

        <Card>
          <CardHeader
            icon={Bot}
            title="AI Career Mentor"
            subtitle="Connected across your profile, roles, quizzes, and roadmap"
            action={
              <Link to="/agent" className="btn btn-secondary btn-sm">
                Open Chat
              </Link>
            }
          />
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginBottom: 14 }}>
            Your mentor reads your real database progress before answering—ask it to explain tough concepts, quiz you on weak topics, or adapt your roadmap pace.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <Link to="/agent" className="btn btn-secondary btn-sm">
              What should I learn next?
            </Link>
            <Link to="/agent" className="btn btn-secondary btn-sm">
              Explain my current topic simply
            </Link>
          </div>
        </Card>
      </div>

      {/* Selected Career Roles (Each clickable to its isolated Role Dashboard) */}
      <Card>
        <CardHeader
          icon={Layers}
          title="My Career Roles & Individual Progress"
          subtitle="Click any role to open its separate roadmap, skill lessons, quizzes, projects, and progress sheet"
          action={
            <Link to="/roles" className="btn btn-secondary btn-sm">
              Manage Roles
            </Link>
          }
        />
        {roles.length === 0 ? (
          <EmptyState
            icon={Layers}
            title="No career roles selected"
            description="Choose one or more target roles (e.g., Java Developer, Frontend Developer, Data Analyst) to start."
            action={
              <Link to="/roles" className="btn btn-primary btn-sm">
                Add Your First Role
              </Link>
            }
          />
        ) : (
          <div className="grid grid-3">
            {roles.map((role) => {
              const p = role.progress || {};
              return (
                <Link
                  key={role.id}
                  to={`/roles/${role.id}`}
                  onClick={() => setActiveRoleId(role.id)}
                  className="glass-card interactive"
                  style={{
                    padding: 18,
                    background: 'rgba(9, 14, 30, 0.7)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Badge variant="purple">{p.readinessScore || 0}% Ready</Badge>
                    <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                      ~{role.estimatedDays || 14} days est.
                    </span>
                  </div>
                  <div style={{ fontSize: 16.5, fontWeight: 700 }}>{role.title}</div>
                  <ProgressBar value={p.readinessScore || 0} height={7} />
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    {p.demonstratedSkills || 0}/{p.totalSkills || 0} skills demonstrated · {p.lessonsCompleted || 0}/{p.totalLessons || 0} lessons
                  </div>
                  <div style={{ fontSize: 12.5, color: '#93c5fd', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 5 }}>
                    Open Role Dashboard <ArrowRight size={13} />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </Card>

      {/* Progressive Evolution Section (Explicitly shows unlocked vs locked stages & WHY) */}
      <Card>
        <CardHeader
          icon={Award}
          title="Progressive Journey Stages"
          subtitle="CareerOS evolves as you demonstrate real skills—locked stages explain exactly what is required next"
        />
        <div className="grid grid-2">
          {[
            {
              key: 'skillsPortfolio',
              title: 'Stage 2 · Skills Portfolio & Progress Analytics',
              icon: CheckCircle2,
              state: unlocks?.skillsPortfolio,
              to: '/progress',
              cta: 'View Progress Sheet',
            },
            {
              key: 'buildShowcase',
              title: 'Stage 3 · Build & Showcase (Skill-Matched Projects)',
              icon: Code2,
              state: unlocks?.buildShowcase,
              to: '/build',
              cta: 'Open Build & Showcase',
            },
            {
              key: 'identityAndOpportunities',
              title: 'Stage 4 · Professional Identity (Verified Resume & LinkedIn)',
              icon: UserCheck,
              state: unlocks?.identityAndOpportunities,
              to: '/identity',
              cta: 'Open Professional Identity',
            },
            {
              key: 'internshipsAndJobs',
              title: 'Stage 5 · Internships, Interview Prep & Applications',
              icon: Briefcase,
              state: unlocks?.internshipsAndJobs,
              to: '/internships',
              cta: 'Open Internships & Jobs',
            },
          ].map((stage) => {
            const unlocked = Boolean(stage.state?.unlocked);
            const Icon = stage.icon;
            return (
              <div
                key={stage.key}
                style={{
                  padding: 16,
                  borderRadius: 14,
                  background: unlocked ? 'rgba(16, 185, 129, 0.08)' : 'rgba(9, 14, 30, 0.65)',
                  border: unlocked ? '1px solid rgba(16, 185, 129, 0.3)' : '1px dashed rgba(148, 163, 184, 0.25)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14 }}>
                      {unlocked ? <Icon size={16} color="#34d399" /> : <Lock size={15} color="#94a3b8" />}
                      <span>{stage.title}</span>
                    </div>
                    <Badge variant={unlocked ? 'emerald' : 'neutral'}>{unlocked ? 'Unlocked' : 'Locked'}</Badge>
                  </div>
                  <p style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>{stage.state?.reason}</p>
                </div>
                {unlocked && (
                  <Link to={stage.to} className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }}>
                    {stage.cta} <ArrowRight size={13} />
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
