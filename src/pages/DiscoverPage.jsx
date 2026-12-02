import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Plus, Save, CheckCircle2, Layers } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { ROLE_CATALOG } from '../config/careerBlocks';
import { Card, CardHeader } from '../components/common/Card';
import { Badge } from '../components/common/StatusBits';

export function DiscoverPage() {
  const { user, roles, updateProfile, addRole, busy } = useCareer();
  const profile = user?.profile || {};

  const [form, setForm] = useState({
    name: profile.name || '',
    college: profile.college || '',
    degree: profile.degree || '',
    branch: profile.branch || '',
    year: profile.year || '',
    dailyStudyHours: profile.dailyStudyHours || 2,
    learningLanguage: profile.learningLanguage || 'English',
    learningPreference: profile.learningPreference || 'Hands-on Projects + Video Playlists',
    targetCareerGoal: profile.targetCareerGoal || '',
    targetDate: profile.targetDate || '',
    interests: profile.interests || [],
    existingKnowledge: profile.existingKnowledge || [],
  });
  const [newTag, setNewTag] = useState('');
  const [newKnown, setNewKnown] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaved(false);
    await updateProfile(form);
    setSaved(true);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Card>
        <CardHeader
          icon={Compass}
          title="Block 1 · Discover Profile & Learning Baseline"
          subtitle="Shared across all career roles and used by your Roadmap Engine & AI Career Mentor"
        />

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="grid grid-3" style={{ gap: 12 }}>
            <div>
              <label className="field-label">Full Name</label>
              <input
                className="input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <label className="field-label">College / University</label>
              <input
                className="input"
                value={form.college}
                onChange={(e) => setForm({ ...form, college: e.target.value })}
              />
            </div>
            <div>
              <label className="field-label">Degree</label>
              <input
                className="input"
                value={form.degree}
                onChange={(e) => setForm({ ...form, degree: e.target.value })}
              />
            </div>
            <div>
              <label className="field-label">Branch</label>
              <input
                className="input"
                value={form.branch}
                onChange={(e) => setForm({ ...form, branch: e.target.value })}
              />
            </div>
            <div>
              <label className="field-label">Year / Semester</label>
              <input
                className="input"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
              />
            </div>
            <div>
              <label className="field-label">Daily Study Hours</label>
              <input
                className="input"
                type="number"
                min={0.5}
                max={16}
                step={0.5}
                value={form.dailyStudyHours}
                onChange={(e) => setForm({ ...form, dailyStudyHours: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="grid grid-3" style={{ gap: 12 }}>
            <div>
              <label className="field-label">Preferred Language</label>
              <select
                className="select"
                value={form.learningLanguage}
                onChange={(e) => setForm({ ...form, learningLanguage: e.target.value })}
              >
                <option value="English">English</option>
                <option value="Hindi + English">Hindi + English</option>
                <option value="Tamil + English">Tamil + English</option>
                <option value="Telugu + English">Telugu + English</option>
              </select>
            </div>
            <div>
              <label className="field-label">Target Readiness Date</label>
              <input
                className="input"
                type="date"
                value={form.targetDate}
                onChange={(e) => setForm({ ...form, targetDate: e.target.value })}
              />
            </div>
            <div>
              <label className="field-label">Target Career Goal</label>
              <input
                className="input"
                value={form.targetCareerGoal}
                onChange={(e) => setForm({ ...form, targetCareerGoal: e.target.value })}
              />
            </div>
          </div>

          {/* Interests & Existing Knowledge */}
          <div className="grid grid-2" style={{ gap: 16 }}>
            <div>
              <label className="field-label">Existing Technical Knowledge</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
                {form.existingKnowledge.map((item) => (
                  <Badge key={item} variant="blue">
                    {item}
                    <button
                      type="button"
                      style={{ background: 'transparent', border: 'none', color: '#bfdbfe', marginLeft: 4 }}
                      onClick={() =>
                        setForm({
                          ...form,
                          existingKnowledge: form.existingKnowledge.filter((k) => k !== item),
                        })
                      }
                    >
                      ×
                    </button>
                  </Badge>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  className="input"
                  placeholder="Add existing skill..."
                  value={newKnown}
                  onChange={(e) => setNewKnown(e.target.value)}
                />
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    if (!newKnown.trim()) return;
                    setForm({ ...form, existingKnowledge: [...form.existingKnowledge, newKnown.trim()] });
                    setNewKnown('');
                  }}
                >
                  <Plus size={14} /> Add
                </button>
              </div>
            </div>

            <div>
              <label className="field-label">Interests</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
                {form.interests.map((item) => (
                  <Badge key={item} variant="purple">
                    {item}
                    <button
                      type="button"
                      style={{ background: 'transparent', border: 'none', color: '#e9d5ff', marginLeft: 4 }}
                      onClick={() =>
                        setForm({ ...form, interests: form.interests.filter((k) => k !== item) })
                      }
                    >
                      ×
                    </button>
                  </Badge>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  className="input"
                  placeholder="Add interest..."
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                />
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    if (!newTag.trim()) return;
                    setForm({ ...form, interests: [...form.interests, newTag.trim()] });
                    setNewTag('');
                  }}
                >
                  <Plus size={14} /> Add
                </button>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 12 }}>
            {saved && (
              <span style={{ color: '#6ee7b7', fontSize: 13, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <CheckCircle2 size={15} /> Saved to profile
              </span>
            )}
            <button type="submit" className="btn btn-primary" disabled={busy}>
              <Save size={15} /> Save Discover Profile
            </button>
          </div>
        </form>
      </Card>

      <Card>
        <CardHeader
          icon={Layers}
          title="Explore Career Roles"
          subtitle="Add new roles to your CareerOS workspace anytime"
          action={
            <Link to="/roles" className="btn btn-secondary btn-sm">
              My Career Roles
            </Link>
          }
        />
        <div className="grid grid-3">
          {ROLE_CATALOG.map((item) => {
            const added = roles.some((r) => r.title.toLowerCase() === item.title.toLowerCase());
            return (
              <div
                key={item.id}
                style={{
                  padding: 14,
                  borderRadius: 12,
                  background: 'rgba(9,14,30,0.72)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                <div>
                  <Badge variant="neutral">{item.category}</Badge>
                  <h4 style={{ fontSize: 15, fontWeight: 700, marginTop: 8 }}>{item.title}</h4>
                  <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 4 }}>{item.summary}</p>
                </div>
                <button
                  type="button"
                  disabled={added || busy}
                  onClick={() => addRole(item.title)}
                  className={`btn btn-sm ${added ? 'btn-secondary' : 'btn-primary'}`}
                >
                  {added ? 'Active in My Roles' : '+ Add Role'}
                </button>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
