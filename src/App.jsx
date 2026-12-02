import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CareerProvider, useCareer } from './context/CareerContext';
import { AppLayout } from './components/layout/AppLayout';
import { AuthPage } from './pages/AuthPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { DashboardPage } from './pages/DashboardPage';
import { RolesPage } from './pages/RolesPage';
import { RoleDashboardPage } from './pages/RoleDashboardPage';
import { SkillLearningPage } from './pages/SkillLearningPage';
import { DiscoverPage } from './pages/DiscoverPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { LearnPage } from './pages/LearnPage';
import { BuildPage } from './pages/BuildPage';
import { OpportunitiesPage } from './pages/OpportunitiesPage';
import { IdentityPage } from './pages/IdentityPage';
import { InternshipsPage } from './pages/InternshipsPage';
import { ProgressSheetPage } from './pages/ProgressSheetPage';
import { HistoryPage } from './pages/HistoryPage';
import { AgentPage } from './pages/AgentPage';
import { SettingsPage } from './pages/SettingsPage';

function CareerRoutes() {
  const { loading, user } = useCareer();

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
        Loading CareerOS workspace...
      </div>
    );
  }

  if (!user) {
    return <AuthPage />;
  }

  if (user.onboardingCompleted === false) {
    return <OnboardingPage />;
  }

  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/roles" element={<RolesPage />} />
        <Route path="/roles/:roleId" element={<RoleDashboardPage />} />
        <Route path="/roles/:roleId/skills/:skillId" element={<SkillLearningPage />} />
        <Route path="/discover" element={<DiscoverPage />} />
        <Route path="/roadmap" element={<RoadmapPage />} />
        <Route path="/learn" element={<LearnPage />} />
        <Route path="/build" element={<BuildPage />} />
        <Route path="/opportunities" element={<OpportunitiesPage />} />
        <Route path="/identity" element={<IdentityPage />} />
        <Route path="/internships" element={<InternshipsPage />} />
        <Route path="/progress" element={<ProgressSheetPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/agent" element={<AgentPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppLayout>
  );
}

export default function App() {
  return (
    <CareerProvider>
      <BrowserRouter>
        <CareerRoutes />
      </BrowserRouter>
    </CareerProvider>
  );
}
