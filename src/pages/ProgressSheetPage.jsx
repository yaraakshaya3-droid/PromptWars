import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, AlertTriangle, Calendar, ArrowRight } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { Card, CardHeader } from '../components/common/Card';
import { ProgressBar } from '../components/common/ProgressBar';
import { Badge, EmptyState } from '../components/common/StatusBits';

export function ProgressSheetPage() {
  const { roles, history } = useCareer();

  const now = Date.now();
  const weekAgo = now - 7 * 24 * 60 * 60 * 1000;
  const monthAgo = now - 30 * 24 * 60 * 60 * 1000;

  const weeklyCount = history.filter((h) => new Date(h.timestamp).getTime() >= weekAgo).length;
  const monthlyCount = history.filter((h) => new Date(h.timestamp).getTime() >= monthAgo).length;

  const overall = roles.reduce(
    (acc, r) => {
      const p = r.progress || {};
      acc.skillsStarted += p.startedSkills || 0;
      acc.skillsDemonstrated += p.demonstratedSkills || 0;
      acc.totalSkills += p.totalSkills || 0;
      acc.lessonsDone += p.lessonsCompleted || 0;
      acc.lessonsTotal += p.totalLessons || 0;
      acc.projectsDone += p.projectsCompleted || 0;
      acc.readinessSum += p.readinessScore || 0;
      if (p.avgQuizScore !== null && p.avgQuizScore !== undefined) {
        acc.quizScores.push(p.avgQuizScore);
      }
      return acc;
    },
    {
      skillsStarted: 0,
      skillsDemonstrated: 0,
      totalSkills: 0,
      lessonsDone: 0,
      lessonsTotal: 0,
      projectsDone: 0,
      readinessSum: 0,
      quizScores: [],
    }
  );

  const avgReadiness = roles.length ? Math.round(overall.readinessSum / roles.length) : 0;
  const avgQuiz = overall.quizScores.length
    ? Math.round(overall.quizScores.reduce((a, b) => a + b, 0) / overall.quizScores.length)
    : null;

  if (!roles.length) {
    return (
      <EmptyState
        icon={BarChart3}
        title="No progress records yet"
        description="Add a career role and complete your first lesson or quiz to populate your Progress Sheet."
        action={
          <Link to="/roles" className="btn btn-primary btn-sm">
            My Career Roles
          </Link>
        }
      />
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Overall Cross-Role Summary */}
      <Card>
        <CardHeader
          icon={BarChart3}
          title="Overall CareerOS Progress Summary"
          subtitle="Calculated directly from your saved lessons, quiz attempts, projects, and activity logs"
        />
        <div className="grid grid-4" style={{ gap: 12 }}>
          <div style={{ padding: 14, borderRadius: 12, background: 'rgba(9,14,30,0.72)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Overall Readiness</div>
            <div style={{ fontSize: 24, fontWeight: 800, margin: '4px 0 8px' }}>{avgReadiness}%</div>
            <ProgressBar value={avgReadiness} height={6} />
          </div>
          <div style={{ padding: 14, borderRadius: 12, background: 'rgba(9,14,30,0.72)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Skills Started / Demonstrated</div>
            <div style={{ fontSize: 24, fontWeight: 800, marginTop: 4 }}>
              {overall.skillsStarted} / {overall.skillsDemonstrated}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>of {overall.totalSkills} total</div>
          </div>
          <div style={{ padding: 14, borderRadius: 12, background: 'rgba(9,14,30,0.72)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Lessons & Avg Quiz Score</div>
            <div style={{ fontSize: 24, fontWeight: 800, marginTop: 4 }}>
              {overall.lessonsDone}/{overall.lessonsTotal}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              Quiz Avg: {avgQuiz !== null ? `${avgQuiz}%` : 'No attempts yet'}
            </div>
          </div>
          <div style={{ padding: 14, borderRadius: 12, background: 'rgba(9,14,30,0.72)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Weekly / Monthly Activity</div>
            <div style={{ fontSize: 24, fontWeight: 800, marginTop: 4 }}>
              {weeklyCount} / {monthlyCount}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 5 }}>
              <Calendar size={12} /> logged events
            </div>
          </div>
        </div>
      </Card>

      {/* Individual Role Progress Sheets */}
      {roles.map((role) => {
        const p = role.progress || {};
        return (
          <Card key={role.id}>
            <CardHeader
              icon={BarChart3}
              title={`${role.title} — Role Progress Sheet`}
              subtitle={`Readiness: ${p.readinessScore || 0}% · ${p.projectsCompleted || 0} completed projects`}
              action={
                <Link to={`/roles/${role.id}`} className="btn btn-secondary btn-sm">
                  Open Role <ArrowRight size={13} />
                </Link>
              }
            />

            <div className="grid grid-4" style={{ gap: 10, marginBottom: 14 }}>
              <div style={{ padding: 11, borderRadius: 10, background: 'rgba(9,14,30,0.65)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Demonstrated Skills</div>
                <div style={{ fontSize: 18, fontWeight: 800 }}>{p.demonstratedSkills}/{p.totalSkills}</div>
              </div>
              <div style={{ padding: 11, borderRadius: 10, background: 'rgba(9,14,30,0.65)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Lessons Completed</div>
                <div style={{ fontSize: 18, fontWeight: 800 }}>{p.lessonsCompleted}/{p.totalLessons}</div>
              </div>
              <div style={{ padding: 11, borderRadius: 10, background: 'rgba(9,14,30,0.65)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Quiz Attempts & Avg</div>
                <div style={{ fontSize: 18, fontWeight: 800 }}>
                  {p.quizAttemptCount} ({p.avgQuizScore !== null && p.avgQuizScore !== undefined ? `${p.avgQuizScore}%` : '—'})
                </div>
              </div>
              <div style={{ padding: 11, borderRadius: 10, background: 'rgba(9,14,30,0.65)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Practice Exercises</div>
                <div style={{ fontSize: 18, fontWeight: 800 }}>{p.practiceCompleted}/{p.totalPractice}</div>
              </div>
            </div>

            {p.revisionTopics?.length > 0 && (
              <div style={{ padding: 12, borderRadius: 10, background: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.28)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 700, fontSize: 13, color: '#fde68a', marginBottom: 6 }}>
                  <AlertTriangle size={15} /> Topics Requiring Revision
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {p.revisionTopics.map((rt) => (
                    <Link key={rt.skillId} to={`/roles/${role.id}/skills/${rt.skillId}`}>
                      <Badge variant="amber">
                        {rt.skillName} ({rt.bestQuizScore ?? 0}%) → Revise
                      </Badge>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}
