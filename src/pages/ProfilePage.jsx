import React, { useState } from 'react';
import { Save, CheckCircle2, User, GraduationCap, Link as LinkIcon, Sparkles, RotateCcw } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { Card, CardHeader } from '../components/common/Card';
import { ProgressBar } from '../components/common/ProgressBar';
import { Badge } from '../components/common/StatusBits';

export function ProfilePage() {
  const { data, metrics, updateProfile, resetToBlankWorkspace } = useCareer();
  const [form, setForm] = useState(data.profile);
  const [interestInput, setInterestInput] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setSavedNotice(false);
  };

  const handleAddInterest = (e) => {
    e.preventDefault();
    const trimmed = interestInput.trim();
    if (!trimmed || form.interests.includes(trimmed)) return;
    setForm((prev) => ({ ...prev, interests: [...prev.interests, trimmed] }));
    setInterestInput('');
    setSavedNotice(false);
  };

  const handleRemoveInterest = (interest) => {
    setForm((prev) => ({
      ...prev,
      interests: prev.interests.filter((item) => item !== interest),
    }));
    setSavedNotice(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(form);
    setSavedNotice(true);
  };

  const handleResetBlank = () => {
    if (window.confirm('Clear all skills, milestones, projects, and applications and start from a fresh blank slate?')) {
      resetToBlankWorkspace();
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <Card>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800 }}>{form.name || 'Student Profile'}</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 13.5 }}>
              Saved to your personal CareerOS account and synced across all 8 modules.
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            <div style={{ minWidth: 200 }}>
              <ProgressBar
                value={metrics.profileCompletion}
                label="Profile Completeness"
                showLabel
                height={9}
              />
            </div>
            <button type="button" className="btn btn-danger btn-sm" onClick={handleResetBlank}>
              <RotateCcw size={14} /> Restart From Scratch
            </button>
          </div>
        </div>
      </Card>

      <form onSubmit={handleSave} className="grid grid-2">
        <Card>
          <CardHeader icon={User} title="Personal & Career Target" subtitle="Core identity displayed across CareerOS" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label className="field-label">Full Name</label>
              <input
                className="input"
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                required
              />
            </div>
            <div className="grid grid-2" style={{ gap: 12 }}>
              <div>
                <label className="field-label">Email Address</label>
                <input
                  className="input"
                  type="email"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                />
              </div>
              <div>
                <label className="field-label">Location</label>
                <input
                  className="input"
                  value={form.location}
                  onChange={(e) => handleChange('location', e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="field-label">Primary Career Goal</label>
              <input
                className="input"
                value={form.careerGoal}
                onChange={(e) => handleChange('careerGoal', e.target.value)}
                placeholder="e.g., Full-Stack AI Engineer"
              />
            </div>
            <div>
              <label className="field-label">Short Bio</label>
              <textarea
                className="textarea"
                rows={3}
                value={form.bio}
                onChange={(e) => handleChange('bio', e.target.value)}
              />
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader icon={GraduationCap} title="Academic & Portfolio Links" subtitle="College details & external profiles" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label className="field-label">College / University</label>
              <input
                className="input"
                value={form.college}
                onChange={(e) => handleChange('college', e.target.value)}
              />
            </div>
            <div>
              <label className="field-label">Degree & Branch</label>
              <input
                className="input"
                value={form.degree}
                onChange={(e) => handleChange('degree', e.target.value)}
              />
            </div>
            <div className="grid grid-2" style={{ gap: 12 }}>
              <div>
                <label className="field-label">Current Semester</label>
                <input
                  className="input"
                  value={form.semester}
                  onChange={(e) => handleChange('semester', e.target.value)}
                />
              </div>
              <div>
                <label className="field-label">Graduation Year</label>
                <input
                  className="input"
                  value={form.graduationYear}
                  onChange={(e) => handleChange('graduationYear', e.target.value)}
                />
              </div>
            </div>
            <div className="grid grid-2" style={{ gap: 12 }}>
              <div>
                <label className="field-label">GitHub Username</label>
                <input
                  className="input"
                  value={form.githubUsername}
                  onChange={(e) => handleChange('githubUsername', e.target.value)}
                />
              </div>
              <div>
                <label className="field-label">Weekly Study Hours</label>
                <input
                  className="input"
                  type="number"
                  min={1}
                  max={60}
                  value={form.weeklyStudyHours}
                  onChange={(e) => handleChange('weeklyStudyHours', Number(e.target.value))}
                />
              </div>
            </div>
            <div>
              <label className="field-label">
                <LinkIcon size={12} style={{ display: 'inline', marginRight: 5 }} />
                LinkedIn URL
              </label>
              <input
                className="input"
                value={form.linkedinUrl}
                onChange={(e) => handleChange('linkedinUrl', e.target.value)}
              />
            </div>
          </div>
        </Card>

        <Card style={{ gridColumn: '1 / -1' }}>
          <CardHeader icon={Sparkles} title="Career Interests & Focus Tags" subtitle="Used to personalize Discover & Opportunities" />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
            {form.interests.map((item) => (
              <Badge key={item} variant="purple">
                <span>{item}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveInterest(item)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#e9d5ff',
                    marginLeft: 4,
                    fontWeight: 700,
                  }}
                  aria-label={`Remove ${item}`}
                >
                  ×
                </button>
              </Badge>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: 8, flex: '1 1 280px', maxWidth: 420 }}>
              <input
                className="input"
                placeholder="Add interest (e.g., Cloud Security, UI Engineering)"
                value={interestInput}
                onChange={(e) => setInterestInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddInterest(e);
                }}
              />
              <button type="button" className="btn btn-secondary" onClick={handleAddInterest}>
                Add Tag
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              {savedNotice && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#6ee7b7', fontSize: 13 }}>
                  <CheckCircle2 size={16} /> Profile Saved
                </span>
              )}
              <button type="submit" className="btn btn-primary">
                <Save size={15} />
                <span>Save Profile</span>
              </button>
            </div>
          </div>
        </Card>
      </form>
    </div>
  );
}
