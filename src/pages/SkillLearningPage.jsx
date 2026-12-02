import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckSquare,
  Square,
  ExternalLink,
  Code2,
  Award,
  Bot,
  HelpCircle,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { Card, CardHeader } from '../components/common/Card';
import { ProgressBar } from '../components/common/ProgressBar';
import { Badge, EmptyState } from '../components/common/StatusBits';

export function SkillLearningPage() {
  const { roleId, skillId } = useParams();
  const { roles, user, toggleLesson, togglePractice, submitQuiz, busy } = useCareer();

  const role = roles.find((r) => r.id === roleId);
  const skills = role?.skills || [];
  const skillIndex = skills.findIndex((s) => s.id === skillId);
  const skill = skillIndex >= 0 ? skills[skillIndex] : null;
  const nextSkill = skillIndex >= 0 && skillIndex + 1 < skills.length ? skills[skillIndex + 1] : null;

  const [tab, setTab] = useState('lessons'); // lessons | resources | practice | quiz | project
  const [openHints, setOpenHints] = useState({});
  const [answers, setAnswers] = useState({});
  const [quizResult, setQuizResult] = useState(null);

  if (!role || !skill) {
    return (
      <EmptyState
        icon={BookOpen}
        title="Skill not found"
        description="Return to Learning Centre to select a valid skill."
        action={
          <Link to="/learn" className="btn btn-primary btn-sm">
            Back to Learning Centre
          </Link>
        }
      />
    );
  }

  const doneTopics = (skill.topics || []).filter((t) => t.completed).length;
  const totalTopics = (skill.topics || []).length;
  const lessonPct = totalTopics ? Math.round((doneTopics / totalTopics) * 100) : 0;

  const handleQuizSubmit = async (e) => {
    e.preventDefault();
    const res = await submitQuiz(role.id, skill.id, answers);
    setQuizResult(res);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Top Breadcrumb + Skill Overview */}
      <Card style={{ border: '1px solid var(--border-accent)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
          <Link to={`/roles/${role.id}`} className="btn btn-secondary btn-sm">
            <ArrowLeft size={14} /> Back to {role.title}
          </Link>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Badge variant="blue">{skill.phaseTitle}</Badge>
            <Badge variant={skill.status === 'demonstrated' ? 'emerald' : skill.status === 'learning' ? 'purple' : 'neutral'}>
              {skill.status === 'demonstrated' ? 'Skill Demonstrated' : skill.status.replace('_', ' ')}
            </Badge>
            {skill.needsRevision && (
              <Badge variant="amber">
                <AlertTriangle size={11} /> Needs Revision
              </Badge>
            )}
          </div>
        </div>

        <h2 style={{ fontSize: 22, fontWeight: 800 }}>{skill.name}</h2>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 6 }}>{skill.explanation}</p>

        <div className="grid grid-3" style={{ gap: 12, marginTop: 14 }}>
          <div style={{ padding: 12, borderRadius: 10, background: 'rgba(9,14,30,0.7)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: '#93c5fd' }}>PREREQUISITES</div>
            <div style={{ fontSize: 12.5, marginTop: 4 }}>
              {(skill.prerequisites || []).join(', ') || 'None — beginner friendly'}
            </div>
          </div>
          <div style={{ padding: 12, borderRadius: 10, background: 'rgba(9,14,30,0.7)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: '#c4b5fd' }}>WHAT TO LEARN FIRST</div>
            <div style={{ fontSize: 12.5, marginTop: 4 }}>{skill.whatFirst}</div>
          </div>
          <div style={{ padding: 12, borderRadius: 10, background: 'rgba(9,14,30,0.7)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: '#6ee7b7' }}>WHAT COMES NEXT</div>
            <div style={{ fontSize: 12.5, marginTop: 4 }}>{skill.whatNext}</div>
          </div>
        </div>

        <div style={{ marginTop: 14 }}>
          <ProgressBar value={lessonPct} label={`${doneTopics}/${totalTopics} Step-by-Step Lessons Completed`} showLabel height={8} />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
          {[
            { id: 'lessons', label: `Step-by-Step Lessons (${doneTopics}/${totalTopics})` },
            { id: 'resources', label: `Verified Resources (${(skill.resources || []).length})` },
            { id: 'practice', label: `Practice & Exercises (${(skill.practiceExercises || []).length})` },
            { id: 'quiz', label: `Assessment Quiz (${skill.bestQuizScore !== null ? `Best ${skill.bestQuizScore}%` : 'Take Quiz'})` },
            { id: 'project', label: 'Mini-Project & Revision' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`btn btn-sm ${tab === t.id ? 'btn-primary' : 'btn-secondary'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Tab 1: Step-by-Step Lessons */}
      {tab === 'lessons' && (
        <Card>
          <CardHeader
            icon={BookOpen}
            title="Step-by-Step Topic Lessons"
            subtitle="Check off each topic as you study it; updates your Progress Sheet & History immediately"
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {(skill.topics || []).map((topic, idx) => (
              <button
                key={topic.id}
                type="button"
                disabled={busy}
                onClick={() => toggleLesson(role.id, skill.id, topic.id)}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                  padding: '14px',
                  borderRadius: 12,
                  textAlign: 'left',
                  background: topic.completed ? 'rgba(16, 185, 129, 0.09)' : 'rgba(9, 14, 30, 0.72)',
                  border: topic.completed ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid var(--border-subtle)',
                  color: '#fff',
                }}
              >
                {topic.completed ? (
                  <CheckSquare size={18} color="#34d399" style={{ marginTop: 2, flexShrink: 0 }} />
                ) : (
                  <Square size={18} color="#64748b" style={{ marginTop: 2, flexShrink: 0 }} />
                )}
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14.5 }}>
                    Lesson {idx + 1}: {topic.title}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 3 }}>{topic.summary}</div>
                </div>
              </button>
            ))}
          </div>
        </Card>
      )}

      {/* Tab 2: Verified Learning Resources */}
      {tab === 'resources' && (
        <Card>
          <CardHeader
            icon={ExternalLink}
            title="Verified Documentation, YouTube Playlists & Courses"
            subtitle={`Matched to ${user?.profile?.learningLanguage || 'English'} preference — every URL is verified`}
          />
          {(skill.resources || []).length === 0 ? (
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              Ask your AI Career Mentor for custom study pointers on this custom skill.
            </p>
          ) : (
            <div className="grid grid-2">
              {skill.resources.map((res, idx) => (
                <a
                  key={idx}
                  href={res.url}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-card interactive"
                  style={{
                    padding: 16,
                    background: 'rgba(9, 14, 30, 0.72)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
                      <Badge variant="purple">{res.type}</Badge>
                      <Badge variant="neutral">{res.level}</Badge>
                      <Badge variant="blue">{res.language}</Badge>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 14.5 }}>{res.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>{res.provider}</div>
                  </div>
                  <ExternalLink size={16} color="#93c5fd" style={{ flexShrink: 0 }} />
                </a>
              ))}
            </div>
          )}
        </Card>
      )}

      {/* Tab 3: Practice & Coding Exercises */}
      {tab === 'practice' && (
        <Card>
          <CardHeader
            icon={Code2}
            title="Practice Questions & Coding Exercises"
            subtitle="Complete hands-on exercises and reveal hints if you get stuck"
          />
          {(skill.practiceExercises || []).length === 0 ? (
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              No preset exercises on this custom skill yet—ask the AI Career Mentor to generate practice problems!
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {skill.practiceExercises.map((ex) => (
                <div
                  key={ex.id}
                  style={{
                    padding: 16,
                    borderRadius: 12,
                    background: ex.completed ? 'rgba(16, 185, 129, 0.08)' : 'rgba(9, 14, 30, 0.72)',
                    border: ex.completed ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <h4 style={{ fontSize: 15, fontWeight: 700 }}>{ex.title}</h4>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => togglePractice(role.id, skill.id, ex.id)}
                      className={`btn btn-sm ${ex.completed ? 'btn-secondary' : 'btn-primary'}`}
                    >
                      {ex.completed ? 'Completed ✓' : 'Mark Completed'}
                    </button>
                  </div>
                  <p style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>{ex.prompt}</p>
                  {ex.hint && (
                    <div style={{ marginTop: 10 }}>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => setOpenHints((p) => ({ ...p, [ex.id]: !p[ex.id] }))}
                      >
                        <HelpCircle size={13} /> {openHints[ex.id] ? 'Hide Hint' : 'Show Hint'}
                      </button>
                      {openHints[ex.id] && (
                        <div style={{ fontSize: 12.5, color: '#fde68a', marginTop: 4 }}>{ex.hint}</div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      {/* Tab 4: Topic-Wise Assessment Quiz */}
      {tab === 'quiz' && (
        <Card>
          <CardHeader
            icon={Award}
            title="Skill Demonstration Quiz"
            subtitle="Score 70% or higher to demonstrate this skill and unlock progressive CareerOS stages"
          />
          {(skill.quiz || []).length === 0 ? (
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              No preset quiz on this custom skill yet—ask the AI Career Mentor to quiz you on {skill.name}.
            </p>
          ) : (
            <form onSubmit={handleQuizSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {skill.quiz.map((q, qIdx) => (
                <div
                  key={q.id}
                  style={{
                    padding: 16,
                    borderRadius: 12,
                    background: 'rgba(9, 14, 30, 0.72)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: 14.5, marginBottom: 10 }}>
                    Q{qIdx + 1}. {q.question}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {q.options.map((opt, oIdx) => (
                      <label
                        key={oIdx}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                          padding: '9px 12px',
                          borderRadius: 9,
                          cursor: 'pointer',
                          background:
                            Number(answers[q.id]) === oIdx
                              ? 'rgba(99, 102, 241, 0.2)'
                              : 'rgba(15, 23, 46, 0.55)',
                          border:
                            Number(answers[q.id]) === oIdx
                              ? '1px solid var(--accent-indigo)'
                              : '1px solid var(--border-subtle)',
                          fontSize: 13.5,
                        }}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          required
                          checked={Number(answers[q.id]) === oIdx}
                          onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <button type="submit" className="btn btn-primary" disabled={busy}>
                  {busy ? 'Grading Quiz...' : 'Submit Assessment'}
                </button>
                {skill.quizAttempts?.length > 0 && (
                  <span style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                    Attempts: {skill.quizAttempts.length} · Best Score: {skill.bestQuizScore}%
                  </span>
                )}
              </div>
            </form>
          )}

          {quizResult && (
            <div
              style={{
                marginTop: 18,
                padding: 16,
                borderRadius: 12,
                background: quizResult.attempt.passed
                  ? 'rgba(16, 185, 129, 0.12)'
                  : 'rgba(245, 158, 11, 0.12)',
                border: quizResult.attempt.passed
                  ? '1px solid rgba(16, 185, 129, 0.35)'
                  : '1px solid rgba(245, 158, 11, 0.35)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 16 }}>
                <CheckCircle2 size={18} color={quizResult.attempt.passed ? '#34d399' : '#fbbf24'} />
                <span>
                  Score: {quizResult.attempt.score}% ({quizResult.attempt.correctCount}/
                  {quizResult.attempt.totalQuestions}) —{' '}
                  {quizResult.attempt.passed
                    ? 'Skill Demonstrated!'
                    : 'Below 70% — Marked for Revision'}
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 }}>
                {quizResult.questionResults.map((qr, i) => (
                  <div key={qr.questionId} style={{ fontSize: 13 }}>
                    <strong>
                      Q{i + 1}: {qr.isCorrect ? '✓ Correct' : '✗ Incorrect'}
                    </strong>{' '}
                    — {qr.explanation}
                  </div>
                ))}
              </div>
              {quizResult.attempt.passed && nextSkill && (
                <div style={{ marginTop: 14 }}>
                  <Link to={`/roles/${role.id}/skills/${nextSkill.id}`} className="btn btn-primary btn-sm">
                    Continue to Next Skill: {nextSkill.name} <ArrowRight size={14} />
                  </Link>
                </div>
              )}
            </div>
          )}
        </Card>
      )}

      {/* Tab 5: Mini-Project & Revision */}
      {tab === 'project' && (
        <div className="grid grid-2">
          <Card>
            <CardHeader icon={Code2} title="Skill Mini-Project" />
            {skill.miniProject ? (
              <div>
                <h4 style={{ fontSize: 16, fontWeight: 700 }}>{skill.miniProject.title}</h4>
                <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 6 }}>
                  {skill.miniProject.goal}
                </p>
              </div>
            ) : (
              <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Build a small applied exercise using {skill.name}.</p>
            )}
          </Card>

          <Card>
            <CardHeader icon={BookOpen} title="Revision Drills" />
            <ul style={{ paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13.5, color: 'var(--text-secondary)' }}>
              {(skill.revisionExercises || ['Summarize core concepts in your own words without notes']).map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </Card>
        </div>
      )}

      {/* Bottom Action Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <Link to="/agent" className="btn btn-secondary">
          <Bot size={15} /> Ask AI Mentor About {skill.name}
        </Link>
        {nextSkill && (
          <Link to={`/roles/${role.id}/skills/${nextSkill.id}`} className="btn btn-secondary">
            Next Skill: {nextSkill.name} <ArrowRight size={15} />
          </Link>
        )}
      </div>
    </div>
  );
}
