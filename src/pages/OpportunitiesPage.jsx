import React, { useEffect, useState } from 'react';
import { Trophy, Calendar, MapPin, Plus } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { apiClient } from '../services/apiClient';
import { Card } from '../components/common/Card';
import { Badge, EmptyState } from '../components/common/StatusBits';
import { Modal } from '../components/common/Modal';

export function OpportunitiesPage() {
  const { roles, createOpportunity, busy } = useCareer();
  const [items, setItems] = useState([]);
  const [loadingOpps, setLoadingOpps] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ title: '', type: 'Hackathon', organizer: '', deadline: '', mode: 'Online', reward: '' });

  const load = async () => {
    setLoadingOpps(true);
    try {
      const res = await apiClient.getOpportunities();
      setItems(res.opportunities || []);
    } finally {
      setLoadingOpps(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const roleTitles = roles.map((r) => r.title);

  const sorted = [...items].sort((a, b) => {
    const aMatch = (a.targetRoles || []).some((rt) => roleTitles.includes(rt)) ? 1 : 0;
    const bMatch = (b.targetRoles || []).some((rt) => roleTitles.includes(rt)) ? 1 : 0;
    return bMatch - aMatch;
  });

  const handlePublish = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    await createOpportunity({ ...form, targetRoles: roleTitles });
    setForm({ title: '', type: 'Hackathon', organizer: '', deadline: '', mode: 'Online', reward: '' });
    setModalOpen(false);
    load();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Card>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 14 }}>
          <div>
            <Badge variant="amber">Block 5 · Opportunities</Badge>
            <h2 style={{ fontSize: 20, fontWeight: 800, marginTop: 8 }}>
              Matched Hackathons, Certifications & Competitions
            </h2>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
              Prioritized for your active roles ({roleTitles.join(', ') || 'None yet'}). Curated entries are explicitly labelled.
            </p>
          </div>
          <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
            <Plus size={15} /> Post Opportunity
          </button>
        </div>
      </Card>

      {loadingOpps ? (
        <Card>Loading opportunities...</Card>
      ) : sorted.length === 0 ? (
        <EmptyState icon={Trophy} title="No opportunities posted yet" description="Post a campus hackathon or certification track." />
      ) : (
        <div className="grid grid-2">
          {sorted.map((opp) => {
            const matchesRole = (opp.targetRoles || []).some((rt) => roleTitles.includes(rt));
            return (
              <Card key={opp.id} interactive>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
                  <Badge variant="purple">{opp.type}</Badge>
                  {matchesRole && <Badge variant="emerald">Matches Your Role</Badge>}
                  <Badge variant={opp.isCurated ? 'amber' : 'blue'}>
                    {opp.isCurated ? 'Curated Entry' : `Posted by ${opp.postedBy || 'Student'}`}
                  </Badge>
                </div>
                <h4 style={{ fontSize: 16, fontWeight: 700 }}>{opp.title}</h4>
                <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 3 }}>{opp.organizer}</p>
                <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 10, fontSize: 12.5, color: 'var(--text-secondary)' }}>
                  {opp.deadline && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Calendar size={13} /> {opp.deadline}
                    </span>
                  )}
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <MapPin size={13} /> {opp.mode}
                  </span>
                </div>
                {opp.reward && <div style={{ fontSize: 12.5, color: '#a7f3d0', marginTop: 8 }}>{opp.reward}</div>}
              </Card>
            );
          })}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Publish Opportunity">
        <form onSubmit={handlePublish} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
          <div>
            <label className="field-label">Title *</label>
            <input
              className="input"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>
          <div className="grid grid-2" style={{ gap: 10 }}>
            <div>
              <label className="field-label">Type</label>
              <select className="select" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                <option>Hackathon</option>
                <option>Certification</option>
                <option>Competition</option>
                <option>Workshop</option>
              </select>
            </div>
            <div>
              <label className="field-label">Deadline</label>
              <input
                className="input"
                type="date"
                value={form.deadline}
                onChange={(e) => setForm({ ...form, deadline: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className="field-label">Organizer</label>
            <input
              className="input"
              value={form.organizer}
              onChange={(e) => setForm({ ...form, organizer: e.target.value })}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={busy}>
              Publish
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
