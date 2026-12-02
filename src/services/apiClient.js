const API_BASE = import.meta.env?.VITE_API_BASE_URL || '/api';

async function request(endpoint, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err = new Error(data.error || `Request failed (${response.status})`);
    err.status = response.status;
    throw err;
  }
  return data;
}

export const apiClient = {
  checkHealth: () => request('/health'),

  // Local fallback auth (only used when Firebase isn't configured in .env)
  registerLocal: (payload) => request('/auth/register', { method: 'POST', body: payload }),
  loginLocal: (payload) => request('/auth/login', { method: 'POST', body: payload }),

  // Workspace & Profile
  getWorkspace: (token) => request('/workspace', { token }),
  completeOnboarding: (token, payload) =>
    request('/onboarding', { method: 'POST', token, body: payload }),
  updateProfile: (token, profile) =>
    request('/profile', { method: 'PUT', token, body: { profile } }),
  updateIdentity: (token, identity) =>
    request('/identity', { method: 'PUT', token, body: { identity } }),

  // Multi-Role Management & Roadmaps
  addRole: (token, title) => request('/roles', { method: 'POST', token, body: { title } }),
  deleteRole: (token, roleId) => request(`/roles/${roleId}`, { method: 'DELETE', token }),
  regenerateRoadmap: (token, roleId, payload) =>
    request(`/roles/${roleId}/roadmap/regenerate`, { method: 'POST', token, body: payload }),
  updateRoadmap: (token, roleId, payload) =>
    request(`/roles/${roleId}/roadmap`, { method: 'PUT', token, body: payload }),
  aiModifyRoadmap: (token, roleId, instruction) =>
    request(`/roles/${roleId}/roadmap/ai-modify`, { method: 'POST', token, body: { instruction } }),

  // Skill Learning, Practice & Quizzes
  toggleLesson: (token, roleId, skillId, topicId) =>
    request(`/roles/${roleId}/skills/${skillId}/lesson`, {
      method: 'POST',
      token,
      body: { topicId },
    }),
  togglePractice: (token, roleId, skillId, exerciseId) =>
    request(`/roles/${roleId}/skills/${skillId}/practice`, {
      method: 'POST',
      token,
      body: { exerciseId },
    }),
  submitQuiz: (token, roleId, skillId, answers) =>
    request(`/roles/${roleId}/skills/${skillId}/quiz`, {
      method: 'POST',
      token,
      body: { answers },
    }),

  // Role Projects, Applications & Interview Prep
  addProject: (token, roleId, payload) =>
    request(`/roles/${roleId}/projects`, { method: 'POST', token, body: payload }),
  updateProject: (token, roleId, projectId, payload) =>
    request(`/roles/${roleId}/projects/${projectId}`, { method: 'PATCH', token, body: payload }),
  addApplication: (token, roleId, payload) =>
    request(`/roles/${roleId}/applications`, { method: 'POST', token, body: payload }),
  updateApplication: (token, roleId, appId, payload) =>
    request(`/roles/${roleId}/applications/${appId}`, { method: 'PATCH', token, body: payload }),
  updateInterview: (token, roleId, interviewPrep) =>
    request(`/roles/${roleId}/interview`, { method: 'PUT', token, body: { interviewPrep } }),

  // Opportunities
  getOpportunities: () => request('/opportunities'),
  createOpportunity: (token, payload) =>
    request('/opportunities', { method: 'POST', token, body: payload }),

  // AI Career Mentor
  askMentor: (token, message, roleId) =>
    request('/ai/mentor', { method: 'POST', token, body: { message, roleId } }),
  clearMentorChats: (token) => request('/ai/mentor/chats', { method: 'DELETE', token }),
};
