import React, { useState } from 'react';
import { Sparkles, Check, Plus, ArrowRight } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { ROLE_CATALOG } from '../config/careerBlocks';
import { Badge } from '../components/common/StatusBits';

const KNOWLEDGE_OPTIONS = [
  'Starting from Zero (No prior coding)',
  'C / C++ Basics',
  'Java Basics',
  'Python Basics',
  'HTML & CSS',
  'JavaScript',
  'React',
  'SQL',
  'Git & GitHub',
];

const INTEREST_OPTIONS = [
  'Web Development',
  'Backend Systems & APIs',
  'Enterprise Java',
  'Data & Analytics',
  'Problem Solving & DSA',
  'AI / LLM Applications',
  'Cloud & Deployment',
];

export function OnboardingPage() {
  const { user, completeOnboarding, logout, busy } = useCareer();

  const [name, setName] = useState(user?.profile?.name || '');
  const [college, setCollege] = useState('');
  const [degree, setDegree] = useState('B.Tech');
  const [branch, setBranch] = useState('Computer Science');
  const [year, setYear] = useState('2nd Year');
  const [existingKnowledge, setExistingKnowledge] = useState([]);
  const [customKnowledge, setCustomKnowledge] = useState('');
  const [interests, setInterests] = useState([]);
  const [desiredRoles, setDesiredRoles] = useState([]);
  const [customRole, setCustomRole] = useState('');
  const [dailyStudyHours, setDailyStudyHours] = useState(2);
  const [targetCareerGoal, setTargetCareerGoal] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [learningLanguage, setLearningLanguage] = useState('English');
  const [learningPreference, setLearningPreference] = useState('Hands-on Projects + Video Playlists');
  const [formError, setFormError] = useState('');

  const toggleItem = (list, setList, value) => {
    setList((prev) => (prev.includes(value) ? prev.filter((i) => i !== value) : [...prev, value]));
  };

  const addCustomKnowledge = () => {
    const val = customKnowledge.trim();
    if (!val || existingKnowledge.includes(val)) return;
    setExistingKnowledge((prev) => [...prev, val]);
    setCustomKnowledge('');
  };

  const addCustomRole = () => {
    const val = customRole.trim();
    if (!val || desiredRoles.includes(val)) return;
    setDesiredRoles((prev) => [...prev, val]);
    setCustomRole('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!name.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    if (desiredRoles.length === 0) {
      setFormError('Select at least one desired job role to generate your starting workspace.');
      return;
    }

    try {
      await completeOnboarding({
        name: name.trim(),
        college,
        degree,
        branch,
        year,
        existingKnowledge,
        interests,
        desiredRoles,
        dailyStudyHours: Number(dailyStudyHours) || 2,
        targetCareerGoal,
        targetDate,
        learningLanguage,
        learningPreference,
      });
    } catch (err) {
      setFormError(err.message || 'Could not save onboarding.');
    }
  };

  return (
    <div style={{ minHeight: '100vh', padding: '28px 18px', display: 'flex', justifyContent: 'center' }}>
      <form
        onSubmit={handleSubmit}
        className="glass-card animate-in"
        style={{
          width: '100%',
          maxWidth: 880,
          padding: 28,
          border: '1px solid var(--border-accent)',
          background: 'rgba(11, 17, 36, 0.94)',
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          alignSelf: 'flex-start',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <Badge variant="purple">
              <Sparkles size={12} /> Block 1 · Discover Setup
            </Badge>
            <h1 style={{ fontSize: 24, fontWeight: 800, marginTop: 10 }}>
              Tell CareerOS where you are starting from
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 13.5, marginTop: 4 }}>
              Your dashboard starts completely empty — no fake skills, projects, or completed tasks. Your answers below create your personalized role roadmaps.
            </p>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={logout}>
            Logout
          </button>
        </div>

        {formError && (
          <div
            style={{
              padding: '10px 12px',
              borderRadius: 10,
              background: 'rgba(244, 63, 94, 0.14)',
              border: '1px solid rgba(244, 63, 94, 0.35)',
              color: '#fda4af',
              fontSize: 13,
            }}
          >
            {formError}
          </div>
        )}

        {/* Education & Identity */}
        <div className="grid grid-2" style={{ gap: 14 }}>
          <div>
            <label className="field-label">Full Name *</label>
            <input className="input" required value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label className="field-label">College / University</label>
            <input
              className="input"
              placeholder="e.g., Anna University / NIT"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
            />
          </div>
          <div className="grid grid-3" style={{ gap: 10, gridColumn: '1 / -1' }}>
            <div>
              <label className="field-label">Degree</label>
              <input className="input" value={degree} onChange={(e) => setDegree(e.target.value)} />
            </div>
            <div>
              <label className="field-label">Branch / Major</label>
              <input className="input" value={branch} onChange={(e) => setBranch(e.target.value)} />
            </div>
            <div>
              <label className="field-label">Current Year / Semester</label>
              <input className="input" value={year} onChange={(e) => setYear(e.target.value)} />
            </div>
          </div>
        </div>

        {/* Existing Technical Knowledge */}
        <div>
          <label className="field-label">Existing Technical Knowledge (Select all that apply)</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            {KNOWLEDGE_OPTIONS.map((item) => {
              const active = existingKnowledge.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleItem(existingKnowledge, setExistingKnowledge, item)}
                  className={`btn btn-sm ${active ? 'btn-primary' : 'btn-secondary'}`}
                >
                  {active && <Check size={13} />} {item}
                </button>
              );
            })}
          </div>
          <div style={{ display: 'flex', gap: 8, maxWidth: 420 }}>
            <input
              className="input"
              placeholder="Add another existing skill..."
              value={customKnowledge}
              onChange={(e) => setCustomKnowledge(e.target.value)}
            />
            <button type="button" className="btn btn-secondary btn-sm" onClick={addCustomKnowledge}>
              <Plus size={14} /> Add
            </button>
          </div>
        </div>

        {/* Interests */}
        <div>
          <label className="field-label">Interests</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {INTEREST_OPTIONS.map((item) => {
              const active = interests.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleItem(interests, setInterests, item)}
                  className={`btn btn-sm ${active ? 'btn-primary' : 'btn-secondary'}`}
                >
                  {active && <Check size={13} />} {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desired Job Roles (Multiple allowed) */}
        <div>
          <label className="field-label">
            Desired Job Roles * (Select one or more — each gets its own dashboard & roadmap)
          </label>
          <div className="grid grid-3" style={{ gap: 10, marginBottom: 10 }}>
            {ROLE_CATALOG.map((role) => {
              const selected = desiredRoles.includes(role.title);
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => toggleItem(desiredRoles, setDesiredRoles, role.title)}
                  style={{
                    padding: 12,
                    borderRadius: 12,
                    textAlign: 'left',
                    background: selected ? 'rgba(99, 102, 241, 0.22)' : 'rgba(9, 14, 30, 0.72)',
                    border: selected ? '1px solid var(--accent-indigo)' : '1px solid var(--border-subtle)',
                    color: '#fff',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: 13.5 }}>{role.title}</strong>
                    {selected && <Check size={15} color="#6ee7b7" />}
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginTop: 4 }}>{role.summary}</div>
                </button>
              );
            })}
          </div>
          <div style={{ display: 'flex', gap: 8, maxWidth: 420 }}>
            <input
              className="input"
              placeholder="Add custom role (e.g., Cloud Engineer)"
              value={customRole}
              onChange={(e) => setCustomRole(e.target.value)}
            />
            <button type="button" className="btn btn-secondary btn-sm" onClick={addCustomRole}>
              <Plus size={14} /> Add Role
            </button>
          </div>
        </div>

        {/* Study Hours, Goal, Target Date, Learning Preferences */}
        <div className="grid grid-2" style={{ gap: 14 }}>
          <div>
            <label className="field-label">Available Study Hours per Day</label>
            <input
              className="input"
              type="number"
              min={0.5}
              max={16}
              step={0.5}
              value={dailyStudyHours}
              onChange={(e) => setDailyStudyHours(e.target.value)}
            />
          </div>
          <div>
            <label className="field-label">Target Readiness Date</label>
            <input
              className="input"
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
            />
          </div>
          <div>
            <label className="field-label">Preferred Learning Language</label>
            <select
              className="select"
              value={learningLanguage}
              onChange={(e) => setLearningLanguage(e.target.value)}
            >
              <option value="English">English</option>
              <option value="Hindi + English">Hindi + English</option>
              <option value="Tamil + English">Tamil + English</option>
              <option value="Telugu + English">Telugu + English</option>
            </select>
          </div>
          <div>
            <label className="field-label">Preferred Learning Style</label>
            <select
              className="select"
              value={learningPreference}
              onChange={(e) => setLearningPreference(e.target.value)}
            >
              <option>Hands-on Projects + Video Playlists</option>
              <option>Official Documentation + Practice Quizzes</option>
              <option>Step-by-Step Guided Lessons</option>
            </select>
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label className="field-label">Target Career Goal</label>
            <input
              className="input"
              placeholder="e.g., Land a Summer 2027 Software Engineering Internship"
              value={targetCareerGoal}
              onChange={(e) => setTargetCareerGoal(e.target.value)}
            />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: 10, borderTop: '1px solid var(--border-subtle)' }}>
          <button type="submit" className="btn btn-primary" disabled={busy}>
            <span>{busy ? 'Creating Your Roadmaps...' : 'Launch My Personalized CareerOS'}</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </form>
    </div>
  );
}
