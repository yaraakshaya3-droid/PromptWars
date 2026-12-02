import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile as firebaseUpdateProfile,
  onAuthStateChanged,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../services/firebase';
import { apiClient } from '../services/apiClient';

const CareerContext = createContext(null);
const TOKEN_STORAGE_KEY = 'careeros_session_token_v3';

export function CareerProvider({ children }) {
  const [authUser, setAuthUser] = useState(null);
  const [token, setToken] = useState(() => window.localStorage.getItem(TOKEN_STORAGE_KEY) || '');
  const [bundle, setBundle] = useState(null);
  const [activeRoleId, setActiveRoleId] = useState('');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [health, setHealth] = useState({
    online: false,
    storageBackend: 'checking',
    firebaseAdminConfigured: false,
    geminiConfigured: false,
  });

  const refreshHealth = useCallback(async () => {
    try {
      const h = await apiClient.checkHealth();
      setHealth({ online: true, ...h });
    } catch {
      setHealth({
        online: false,
        storageBackend: 'offline',
        firebaseAdminConfigured: false,
        geminiConfigured: false,
      });
    }
  }, []);

  const getFreshToken = useCallback(async () => {
    if (isFirebaseConfigured && auth?.currentUser) {
      return auth.currentUser.getIdToken();
    }
    return token;
  }, [token]);

  const applyBundle = useCallback((nextBundle) => {
    setBundle(nextBundle);
    if (nextBundle?.roles?.length) {
      setActiveRoleId((prev) =>
        nextBundle.roles.some((r) => r.id === prev) ? prev : nextBundle.roles[0].id
      );
    } else {
      setActiveRoleId('');
    }
  }, []);

  const loadWorkspace = useCallback(
    async (overrideToken) => {
      const activeTok = overrideToken || (await getFreshToken());
      if (!activeTok) {
        setBundle(null);
        setLoading(false);
        return;
      }
      try {
        const res = await apiClient.getWorkspace(activeTok);
        applyBundle(res);
        setError('');
      } catch (err) {
        if (err.status === 401) {
          window.localStorage.removeItem(TOKEN_STORAGE_KEY);
          setToken('');
          setBundle(null);
        } else {
          setError(err.message || 'Failed to load workspace.');
        }
      } finally {
        setLoading(false);
      }
    },
    [applyBundle, getFreshToken]
  );

  useEffect(() => {
    refreshHealth();
  }, [refreshHealth]);

  useEffect(() => {
    if (isFirebaseConfigured && auth) {
      const unsub = onAuthStateChanged(auth, async (fbUser) => {
        if (!fbUser) {
          setAuthUser(null);
          setToken('');
          setBundle(null);
          setLoading(false);
          return;
        }
        setAuthUser({
          uid: fbUser.uid,
          email: fbUser.email,
          name: fbUser.displayName || '',
        });
        const idToken = await fbUser.getIdToken();
        setToken(idToken);
        await loadWorkspace(idToken);
      });
      return () => unsub();
    }

    // Local Express fallback session hydration
    if (token) {
      loadWorkspace(token);
    } else {
      setLoading(false);
    }
  }, [loadWorkspace, token]);

  const register = async ({ name, email, password }) => {
    setError('');
    setBusy(true);
    try {
      if (isFirebaseConfigured && auth) {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        if (name.trim()) {
          await firebaseUpdateProfile(cred.user, { displayName: name.trim() });
        }
        const idToken = await cred.user.getIdToken(true);
        setToken(idToken);
        await loadWorkspace(idToken);
      } else {
        const res = await apiClient.registerLocal({ name, email, password });
        window.localStorage.setItem(TOKEN_STORAGE_KEY, res.token);
        setToken(res.token);
        setAuthUser({ uid: res.user.uid, email: res.user.profile.email, name: res.user.profile.name });
        applyBundle(res);
      }
    } finally {
      setBusy(false);
    }
  };

  const login = async ({ email, password }) => {
    setError('');
    setBusy(true);
    try {
      if (isFirebaseConfigured && auth) {
        const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
        const idToken = await cred.user.getIdToken();
        setToken(idToken);
        await loadWorkspace(idToken);
      } else {
        const res = await apiClient.loginLocal({ email, password });
        window.localStorage.setItem(TOKEN_STORAGE_KEY, res.token);
        setToken(res.token);
        setAuthUser({ uid: res.user.uid, email: res.user.profile.email, name: res.user.profile.name });
        applyBundle(res);
      }
    } finally {
      setBusy(false);
    }
  };

  const resetPassword = async (email) => {
    if (!isFirebaseConfigured || !auth) {
      throw new Error(
        'Forgot Password email reset requires Firebase Authentication configured in .env.'
      );
    }
    await sendPasswordResetEmail(auth, email.trim());
  };

  const logout = async () => {
    if (isFirebaseConfigured && auth) {
      await signOut(auth);
    }
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken('');
    setAuthUser(null);
    setBundle(null);
    setActiveRoleId('');
  };

  const runAction = async (fn) => {
    setError('');
    setBusy(true);
    try {
      const tok = await getFreshToken();
      const res = await fn(tok);
      if (res?.user && res?.roles) {
        applyBundle(res);
      }
      return res;
    } catch (err) {
      setError(err.message || 'Operation failed.');
      throw err;
    } finally {
      setBusy(false);
    }
  };

  const value = {
    isFirebaseConfigured,
    authUser,
    bundle,
    user: bundle?.user || null,
    roles: bundle?.roles || [],
    history: bundle?.history || [],
    mentorChats: bundle?.mentorChats || [],
    unlocks: bundle?.unlocks || null,
    meta: bundle?.meta || health,
    health,
    activeRoleId,
    setActiveRoleId,
    activeRole: (bundle?.roles || []).find((r) => r.id === activeRoleId) || (bundle?.roles || [])[0] || null,
    loading,
    busy,
    error,
    clearError: () => setError(''),
    register,
    login,
    resetPassword,
    logout,
    refreshWorkspace: () => loadWorkspace(),
    completeOnboarding: (payload) => runAction((t) => apiClient.completeOnboarding(t, payload)),
    updateProfile: async (profile) => {
      const res = await runAction((t) => apiClient.updateProfile(t, profile));
      await loadWorkspace();
      return res;
    },
    updateIdentity: async (identity) => {
      const res = await runAction((t) => apiClient.updateIdentity(t, identity));
      await loadWorkspace();
      return res;
    },
    addRole: (title) => runAction((t) => apiClient.addRole(t, title)),
    deleteRole: (roleId) => runAction((t) => apiClient.deleteRole(t, roleId)),
    regenerateRoadmap: (roleId, payload) =>
      runAction((t) => apiClient.regenerateRoadmap(t, roleId, payload)),
    updateRoadmap: (roleId, payload) =>
      runAction((t) => apiClient.updateRoadmap(t, roleId, payload)),
    aiModifyRoadmap: (roleId, instruction) =>
      runAction((t) => apiClient.aiModifyRoadmap(t, roleId, instruction)),
    toggleLesson: (roleId, skillId, topicId) =>
      runAction((t) => apiClient.toggleLesson(t, roleId, skillId, topicId)),
    togglePractice: (roleId, skillId, exerciseId) =>
      runAction((t) => apiClient.togglePractice(t, roleId, skillId, exerciseId)),
    submitQuiz: (roleId, skillId, answers) =>
      runAction((t) => apiClient.submitQuiz(t, roleId, skillId, answers)),
    addProject: (roleId, payload) => runAction((t) => apiClient.addProject(t, roleId, payload)),
    updateProject: (roleId, projectId, payload) =>
      runAction((t) => apiClient.updateProject(t, roleId, projectId, payload)),
    addApplication: (roleId, payload) =>
      runAction((t) => apiClient.addApplication(t, roleId, payload)),
    updateApplication: (roleId, appId, payload) =>
      runAction((t) => apiClient.updateApplication(t, roleId, appId, payload)),
    updateInterview: (roleId, prep) =>
      runAction((t) => apiClient.updateInterview(t, roleId, prep)),
    createOpportunity: async (payload) => {
      const res = await runAction((t) => apiClient.createOpportunity(t, payload));
      await loadWorkspace();
      return res;
    },
    askMentor: (message, roleId) => runAction((t) => apiClient.askMentor(t, message, roleId)),
    clearMentorChats: () => runAction((t) => apiClient.clearMentorChats(t)),
  };

  return <CareerContext.Provider value={value}>{children}</CareerContext.Provider>;
}

export function useCareer() {
  const ctx = useContext(CareerContext);
  if (!ctx) throw new Error('useCareer must be used inside CareerProvider');
  return ctx;
}
