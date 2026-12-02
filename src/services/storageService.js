/**
 * Multi-student session & LocalStorage persistence helper.
 * Stores active auth token/session and per-student workspace cache.
 */

const SESSION_KEY = 'careeros_session_v2';
const LOCAL_ACCOUNTS_KEY = 'careeros_local_accounts_v2';

export const storageService = {
  getSession() {
    try {
      const raw = window.localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  setSession(session) {
    try {
      if (!session) {
        window.localStorage.removeItem(SESSION_KEY);
      } else {
        window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      }
    } catch (error) {
      console.warn('CareerOS: Failed to persist session.', error);
    }
  },

  getLocalAccounts() {
    try {
      const raw = window.localStorage.getItem(LOCAL_ACCOUNTS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  },

  saveLocalAccount(email, record) {
    try {
      const all = this.getLocalAccounts();
      all[email.toLowerCase()] = record;
      window.localStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify(all));
    } catch (error) {
      console.warn('CareerOS: Failed to save local account.', error);
    }
  },
};
