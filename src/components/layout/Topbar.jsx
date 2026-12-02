import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, LogOut, Bot, ShieldCheck, HardDrive, Settings } from 'lucide-react';
import { useCareer } from '../../context/CareerContext';
import { Badge } from '../common/StatusBits';

const ROUTE_META = {
  '/': { title: 'Main Career Dashboard', subtitle: 'Progressive overview across your chosen career roles' },
  '/roles': { title: 'My Career Roles', subtitle: 'Manage multiple target roles and open isolated dashboards' },
  '/discover': { title: '1. Discover Careers', subtitle: 'Education, existing skills, interests & role discovery' },
  '/roadmap': { title: '2. My Roadmaps', subtitle: 'Phases, skills, topics, milestones & AI adjustments' },
  '/learn': { title: '3. Learning Centre', subtitle: 'Step-by-step skill lessons, verified docs, practice & quizzes' },
  '/build': { title: '4. Build & Showcase', subtitle: 'Projects built from your demonstrated skills' },
  '/opportunities': { title: '5. Opportunities', subtitle: 'Hackathons, certifications & competitions aligned to your roles' },
  '/identity': { title: '6. Professional Identity', subtitle: 'Resume & LinkedIn built strictly from verified achievements' },
  '/internships': { title: '7. Applications & Jobs', subtitle: 'Job readiness score, interview prep & application tracker' },
  '/progress': { title: 'Progress Sheet', subtitle: 'Role-by-role and overall database-calculated learning metrics' },
  '/history': { title: 'Activity History', subtitle: 'Timestamped record of lessons, quizzes, projects & roadmap edits' },
  '/agent': { title: '8. AI Career Mentor', subtitle: 'Personalized guidance connected across all 7 CareerOS blocks' },
  '/settings': { title: 'Settings & Account', subtitle: 'Profile, Firebase/Gemini connection status & preferences' },
};

export function Topbar({ onOpenMenu }) {
  const { pathname } = useLocation();
  const { isFirebaseConfigured, meta, logout, roles, activeRole } = useCareer();

  const routeMeta =
    ROUTE_META[pathname] ||
    (pathname.includes('/skills/')
      ? { title: 'Skill Learning Page', subtitle: 'Lessons, verified resources, coding practice & topic quiz' }
      : pathname.startsWith('/roles/')
      ? { title: activeRole?.title || 'Role Dashboard', subtitle: 'Isolated workspace for this career role' }
      : ROUTE_META['/']);

  const usingFirestore = isFirebaseConfigured && meta?.storageBackend === 'firestore';

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="mobile-menu-btn" onClick={onOpenMenu} aria-label="Open navigation">
          <Menu size={19} />
        </button>
        <div className="topbar-title-group">
          <h1>{routeMeta.title}</h1>
          <p>{routeMeta.subtitle}</p>
        </div>
      </div>

      <div className="topbar-actions">
        {roles.length > 0 && (
          <span className="hide-sm">
            <Badge variant={usingFirestore ? 'emerald' : 'amber'}>
              {usingFirestore ? <ShieldCheck size={11} /> : <HardDrive size={11} />}
              <span>{usingFirestore ? 'Firestore Synced' : 'Express Local DB'}</span>
            </Badge>
          </span>
        )}
        <Link to="/agent" className="btn btn-secondary btn-sm hide-sm">
          <Bot size={15} />
          <span>AI Mentor</span>
        </Link>
        <Link to="/settings" className="btn btn-ghost btn-sm" title="Settings">
          <Settings size={15} />
        </Link>
        <button onClick={logout} className="btn btn-ghost btn-sm" title="Logout">
          <LogOut size={15} />
          <span className="hide-sm">Logout</span>
        </button>
      </div>
    </header>
  );
}
