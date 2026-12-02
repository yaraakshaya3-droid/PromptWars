import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Layers,
  Compass,
  Map,
  BookOpen,
  Code2,
  Trophy,
  UserCheck,
  Briefcase,
  BarChart3,
  History,
  Bot,
  Settings,
  Sparkles,
  Lock,
  X,
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';

export function Sidebar({ isOpen, onClose }) {
  const { user, unlocks } = useCareer();
  const profile = user?.profile || {};
  const initials = (profile.name || 'ST')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const navSections = [
    {
      label: 'Core Workspace',
      items: [
        { to: '/', label: 'Main Dashboard', icon: LayoutDashboard, end: true },
        { to: '/roles', label: 'My Career Roles', icon: Layers },
        { to: '/discover', label: '1. Discover Careers', icon: Compass },
      ],
    },
    {
      label: 'Learning & Career Blocks',
      items: [
        { to: '/roadmap', label: '2. My Roadmaps', icon: Map },
        { to: '/learn', label: '3. Learning Centre', icon: BookOpen },
        {
          to: '/build',
          label: '4. Projects (Build)',
          icon: Code2,
          locked: !unlocks?.buildShowcase?.unlocked,
        },
        { to: '/opportunities', label: '5. Opportunities', icon: Trophy },
        {
          to: '/identity',
          label: '6. Professional Identity',
          icon: UserCheck,
          locked: !unlocks?.identityAndOpportunities?.unlocked,
        },
        {
          to: '/internships',
          label: '7. Applications & Jobs',
          icon: Briefcase,
          locked: !unlocks?.internshipsAndJobs?.unlocked,
        },
      ],
    },
    {
      label: 'Tracking & Mentor',
      items: [
        { to: '/progress', label: 'Progress Sheet', icon: BarChart3 },
        { to: '/history', label: 'History', icon: History },
        { to: '/agent', label: '8. AI Career Mentor', icon: Bot },
        { to: '/settings', label: 'Settings', icon: Settings },
      ],
    },
  ];

  return (
    <>
      <div className={`sidebar-backdrop ${isOpen ? 'open' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <NavLink to="/" className="brand-mark" onClick={onClose}>
            <div className="brand-logo">
              <Sparkles size={19} />
            </div>
            <div>
              <div className="brand-title">CareerOS</div>
              <div className="brand-subtitle">Personal Career Mentor</div>
            </div>
          </NavLink>
          <button
            className="mobile-menu-btn"
            onClick={onClose}
            aria-label="Close navigation"
            style={{ width: 32, height: 32 }}
          >
            <X size={16} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Primary Navigation">
          {navSections.map((section) => (
            <div key={section.label}>
              <div className="nav-section-label">{section.label}</div>
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={onClose}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  >
                    <Icon size={17} />
                    <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.label}
                    </span>
                    {item.locked && <Lock size={13} color="#94a3b8" />}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <NavLink to="/settings" onClick={onClose} className="sidebar-profile-card">
            <div className="avatar-circle">{initials}</div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div
                style={{
                  fontSize: '13px',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {profile.name || 'Student'}
              </div>
              <div
                style={{
                  fontSize: '11px',
                  color: 'var(--text-secondary)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {profile.degree || 'CareerOS'} {profile.year ? `· ${profile.year}` : ''}
              </div>
            </div>
          </NavLink>
        </div>
      </aside>
    </>
  );
}
