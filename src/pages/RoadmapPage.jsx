import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Map, Plus, Sparkles, RefreshCw, ArrowRight, BookOpen, Bot } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { Card, CardHeader } from '../components/common/Card';
import { ProgressBar } from '../components/common/ProgressBar';
import { Badge, EmptyState } from '../components/common/StatusBits';
import { Modal } from '../components/common/Modal';

export function RoadmapPage() {
  const {
    roles,
    activeRole,
    setActiveRoleId,
    regenerateRoadmap,
    updateRoadmap,
    aiModifyRoadmap,
    busy,
  } = useCareer();

  const [aiPrompt, setAiPrompt] = useState('');
  const [aiNotice, setAiNotice] = useState('');
  const [aiErr, setAiErr] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [newSkill, setNewSkill] = useState({
    name: '',
    phaseTitle: 'Custom Phase',
    estimatedHours: 8,
    whatFirst: '',
    whyNeeded: '',
    whatNext: '',
    explanation: '',
  });

  if (!roles.length || !activeRole) {
    return (
      <EmptyState
        icon={Map}
        title="No role roadmaps yet"
        description="Add a desired career role first to generate its personalized multi-phase roadmap."
        action={
          <Link to="/roles" className="btn btn-primary btn-sm">
            Go to My Career Roles
          </Link>
        }
      />
    );
  }

  const p = activeRole.progress || {};

  const handleAiModify = async (e) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;
    setAiNotice('');
    setAiErr('');
    try {
      const res = await aiModifyRoadmap(activeRole.id, aiPrompt.trim());
      setAiNotice(res.explanation || 'Roadmap adapted by AI.');
      setAiPrompt('');
    } catch (err) {
      setAiErr(err.message || 'AI roadmap modification failed.');
    }
  };

  const handleAddSkill = async (e) => {
    e.preventDefault();
    if (!newSkill.name.trim()) return;
    const id = `skill-${Date.now()}`;
    const created = {
      id,
      name: newSkill.name.trim(),
      phaseId: 'phase-custom',
      phaseTitle: newSkill.phaseTitle || 'Custom Phase',
      order: (activeRole.skills || []).length + 1,
      estimatedHours: Number(newSkill.estimatedHours) || 8,
      prerequisites: [],
      whatFirst: newSkill.whatFirst || 'Core syntax and foundational concepts.',
      whyNeeded: newSkill.whyNeeded || `Supports your ${activeRole.title} readiness.`,
      whatNext: newSkill.whatNext || 'Apply in a mini-project.',
      explanation: newSkill.explanation || 'Custom skill added to your roadmap.',
      status: 'not_started',
      topics: [
        { id: `${id}-t-1`, title: 'Core Concepts & Setup', summary: 'Foundational walkthrough.', completed: false },
        { id: `${id}-t-2`, title: 'Guided Practice', summary: 'Hands-on exercises.', completed: false },
      ],
      resources: [],
      practiceExercises: [],
      quiz: [],
      quizAttempts: [],
      bestQuizScore: null,
      needsRevision: false,
    };
    await updateRoadmap(activeRole.id, { skills: [...(activeRole.skills || []), created] });
    setNewSkill({
      name: '',
      phaseTitle: 'Custom Phase',
      estimatedHours: 8,
      whatFirst: '',
      whyNeeded: '',
      whatNext: '',
      explanation: '',
    });
    setModalOpen(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Role Selector */}
      <Card>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 14 }}>
          <div>
            <Badge variant="purple">Block 2 · Adaptive Multi-Role Roadmap</Badge>
            <h2 style={{ fontSize: 20, fontWeight: 800, marginTop: 8 }}>{activeRole.title} Roadmap</h2>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 3 }}>
              Estimated completion: <strong>~{activeRole.estimatedDays || 14} days</strong> at{' '}
              <strong>{activeRole.dailyStudyHours || 2} hrs/day</strong>
              {activeRole.targetDate ? ` · Target date: ${activeRole.targetDate}` : ''}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={busy}
              onClick={() => regenerateRoadmap(activeRole.id, {})}
            >
              <RefreshCw size={14} /> Regenerate Plan
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setModalOpen(true)}>
              <Plus size={14} /> Add Skill
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
          {roles.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setActiveRoleId(r.id)}
              className={`btn btn-sm ${r.id === activeRole.id ? 'btn-primary' : 'btn-secondary'}`}
            >
              {r.title} ({r.progress?.readinessScore || 0}%)
            </button>
          ))}
        </div>

        <div style={{ marginTop: 14 }}>
          <ProgressBar
            value={p.readinessScore || 0}
            label={`${p.demonstratedSkills || 0}/${p.totalSkills || 0} Skills Demonstrated · ${p.lessonsCompleted || 0}/${p.totalLessons || 0} Lessons`}
            showLabel
            height={8}
          />
        </div>
      </Card>

      {/* AI Modification Bar */}
      <Card>
        <CardHeader
          icon={Bot}
          title="Request AI Roadmap Adjustment"
          subtitle="Ask the backend Gemini architect to adapt pacing, add a topic, or focus on weak skills"
        />
        <form onSubmit={handleAiModify} style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <input
            className="input"
            style={{ flex: '1 1 280px' }}
            placeholder="e.g., Add REST API testing with Postman or reduce daily pace for finals..."
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
          />
          <button type="submit" className="btn btn-primary" disabled={busy}>
            <Sparkles size={15} /> {busy ? 'Updating...' : 'Apply AI Modification'}
          </button>
        </form>
        {aiNotice && <div style={{ marginTop: 10, fontSize: 13, color: '#6ee7b7' }}>{aiNotice}</div>}
        {aiErr && <div style={{ marginTop: 10, fontSize: 13, color: '#fda4af' }}>{aiErr}</div>}
      </Card>

      {/* Skill Sequence */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {(activeRole.skills || []).map((skill, index) => {
          const doneTopics = (skill.topics || []).filter((t) => t.completed).length;
          const totalTopics = (skill.topics || []).length;
          const pct = totalTopics ? Math.round((doneTopics / totalTopics) * 100) : 0;

          return (
            <Card key={skill.id} interactive>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16, alignItems: 'flex-start' }}>
                <div style={{ flex: '1 1 420px' }}>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', marginBottom: 8 }}>
                    <Badge variant="neutral">Step {index + 1}</Badge>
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
                      {skill.status.replace('_', ' ')}
                    </Badge>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>~{skill.estimatedHours} hrs</span>
                  </div>

                  <h3 style={{ fontSize: 17.5, fontWeight: 700, marginBottom: 8 }}>{skill.name}</h3>

                  <div style={{ display: 'grid', gap: 6, fontSize: 13, color: 'var(--text-secondary)' }}>
                    <div>
                      <strong style={{ color: '#93c5fd' }}>What to learn first:</strong> {skill.whatFirst}
                    </div>
                    <div>
                      <strong style={{ color: '#c4b5fd' }}>Why it is needed:</strong> {skill.whyNeeded}
                    </div>
                    <div>
                      <strong style={{ color: '#6ee7b7' }}>What comes next:</strong> {skill.whatNext}
                    </div>
                  </div>
                </div>

                <div style={{ minWidth: 220, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <ProgressBar value={pct} label={`${doneTopics}/${totalTopics} Topics Done`} showLabel height={7} />
                  <Link to={`/roles/${activeRole.id}/skills/${skill.id}`} className="btn btn-primary btn-sm">
                    <BookOpen size={14} /> Open Skill Learning Page <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add Skill to Roadmap">
        <form onSubmit={handleAddSkill} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
          <div className="grid grid-2" style={{ gap: 10 }}>
            <div>
              <label className="field-label">Skill Name *</label>
              <input
                className="input"
                required
                value={newSkill.name}
                onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
              />
            </div>
            <div>
              <label className="field-label">Estimated Hours</label>
              <input
                className="input"
                type="number"
                min={1}
                value={newSkill.estimatedHours}
                onChange={(e) => setNewSkill({ ...newSkill, estimatedHours: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className="field-label">Phase Title</label>
            <input
              className="input"
              value={newSkill.phaseTitle}
              onChange={(e) => setNewSkill({ ...newSkill, phaseTitle: e.target.value })}
            />
          </div>
          <div>
            <label className="field-label">What to learn first</label>
            <input
              className="input"
              value={newSkill.whatFirst}
              onChange={(e) => setNewSkill({ ...newSkill, whatFirst: e.target.value })}
            />
          </div>
          <div>
            <label className="field-label">Why it is needed</label>
            <input
              className="input"
              value={newSkill.whyNeeded}
              onChange={(e) => setNewSkill({ ...newSkill, whyNeeded: e.target.value })}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={busy}>
              Save Skill
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
