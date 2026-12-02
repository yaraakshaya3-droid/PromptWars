import React, { useState } from 'react';
import { History } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { Card, CardHeader } from '../components/common/Card';
import { Badge, EmptyState } from '../components/common/StatusBits';

export function HistoryPage() {
  const { history, roles } = useCareer();
  const [roleFilter, setRoleFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  const filtered = history.filter((item) => {
    const matchesRole = roleFilter === 'all' || item.roleId === roleFilter;
    const matchesType = typeFilter === 'all' || item.type === typeFilter;
    return matchesRole && matchesType;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Card>
        <CardHeader
          icon={History}
          title="Activity History"
          subtitle="Timestamped audit log of skills, lessons, quizzes, roadmap edits, projects, and applications"
        />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <select className="select" style={{ width: 'auto' }} value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
            <option value="all">All Roles</option>
            <option value="global">General / Profile</option>
            {roles.map((r) => (
              <option key={r.id} value={r.id}>
                {r.title}
              </option>
            ))}
          </select>

          <select className="select" style={{ width: 'auto' }} value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
            <option value="all">All Event Types</option>
            <option value="lesson">Lessons</option>
            <option value="practice">Practice</option>
            <option value="quiz">Quizzes</option>
            <option value="roadmap">Roadmap</option>
            <option value="project">Projects</option>
            <option value="application">Applications</option>
            <option value="identity">Identity</option>
            <option value="onboarding">Onboarding</option>
          </select>
        </div>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState
          icon={History}
          title="No history entries match your filters"
          description="Your real learning activities will appear here with timestamps as you complete lessons, quizzes, and projects."
        />
      ) : (
        <Card>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {filtered.map((evt) => (
              <div
                key={evt.id}
                style={{
                  padding: '12px 14px',
                  borderRadius: 12,
                  background: 'rgba(9,14,30,0.72)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13.5 }}>{evt.title}</div>
                  {evt.details && <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 2 }}>{evt.details}</div>}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <Badge variant="purple">{evt.roleTitle || 'General'}</Badge>
                  <Badge variant="neutral">{evt.type}</Badge>
                  <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                    {new Date(evt.timestamp).toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
