import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight, AlertTriangle } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { Card } from '../components/common/Card';
import { ProgressBar } from '../components/common/ProgressBar';
import { Badge, EmptyState } from '../components/common/StatusBits';

export function LearnPage() {
  const { roles, user } = useCareer();
  const [filter, setFilter] = useState('all'); // all | not_started | learning | demonstrated | revision

  if (!roles.length) {
    return (
      <EmptyState
        icon={BookOpen}
        title="No skills to learn yet"
        description="Add a career role first to unlock structured skill learning pages."
        action={
          <Link to="/roles" className="btn btn-primary btn-sm">
            Choose Career Role
          </Link>
        }
      />
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Card>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 14 }}>
          <div>
            <Badge variant="blue">Block 3 · Learning Centre</Badge>
            <h2 style={{ fontSize: 20, fontWeight: 800, marginTop: 8 }}>
              Skill-by-Skill Learning Library
            </h2>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
              Language preference: <strong>{user?.profile?.learningLanguage || 'English'}</strong> · Style:{' '}
              <strong>{user?.profile?.learningPreference || 'Guided'}</strong>. Open any skill for lessons, verified resources, practice, and quizzes.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {[
              { key: 'all', label: 'All' },
              { key: 'not_started', label: 'Not Started' },
              { key: 'learning', label: 'In Progress' },
              { key: 'demonstrated', label: 'Demonstrated' },
              { key: 'revision', label: 'Needs Revision' },
            ].map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={`btn btn-sm ${filter === f.key ? 'btn-primary' : 'btn-secondary'}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {roles.map((role) => {
        const filteredSkills = (role.skills || []).filter((sk) => {
          if (filter === 'all') return true;
          if (filter === 'revision') return sk.needsRevision;
          return sk.status === filter;
        });

        return (
          <div key={role.id} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3 style={{ fontSize: 17, fontWeight: 700 }}>{role.title}</h3>
              <Link to={`/roles/${role.id}`} style={{ fontSize: 12.5, color: '#93c5fd' }}>
                Open Role Dashboard →
              </Link>
            </div>

            {filteredSkills.length === 0 ? (
              <Card>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                  No skills match the "{filter}" filter in {role.title}.
                </p>
              </Card>
            ) : (
              <div className="grid grid-3">
                {filteredSkills.map((sk) => {
                  const done = (sk.topics || []).filter((t) => t.completed).length;
                  const total = (sk.topics || []).length;
                  const pct = total ? Math.round((done / total) * 100) : 0;

                  return (
                    <Card key={sk.id} interactive style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
                      <div>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
                          <Badge variant={sk.status === 'demonstrated' ? 'emerald' : sk.status === 'learning' ? 'purple' : 'neutral'}>
                            {sk.status.replace('_', ' ')}
                          </Badge>
                          {sk.needsRevision && (
                            <Badge variant="amber">
                              <AlertTriangle size={11} /> Revision
                            </Badge>
                          )}
                        </div>
                        <h4 style={{ fontSize: 15.5, fontWeight: 700 }}>{sk.name}</h4>
                        <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 4 }}>
                          {sk.whatFirst}
                        </p>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        <ProgressBar value={pct} label={`${done}/${total} Lessons`} showLabel height={6} />
                        <Link to={`/roles/${role.id}/skills/${sk.id}`} className="btn btn-primary btn-sm">
                          Start / Continue Skill <ArrowRight size={14} />
                        </Link>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
