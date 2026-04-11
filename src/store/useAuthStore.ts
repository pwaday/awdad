import { create } from 'zustand';

export type UserRole = 'admin' | 'user';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

interface AuthState {
  user: AuthUser | null;
  // When admin is impersonating a user, this holds that user. The "real"
  // logged-in admin remains in `user`. UI should treat `viewingAs ?? user`
  // as the effective identity for display purposes.
  viewingAs: AuthUser | null;
  isAuthenticated: boolean;
  error: string | null;
  signIn: (email: string, password: string) => Promise<boolean>;
  signOut: () => void;
  hydrate: () => void;
  startImpersonation: (target: AuthUser) => void;
  stopImpersonation: () => void;
}

// Hardcoded credentials for the prototype.
// In a real app these would live on a server.
const ADMIN_EMAIL = 'admin@verdant.app';
const ADMIN_PASSWORD = 'Verdant@2026';

const STORAGE_KEY = 'verdant-auth-user';

function persistUser(user: AuthUser | null) {
  try {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

function readPersistedUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  viewingAs: null,
  isAuthenticated: false,
  error: null,

  signIn: async (email, password) => {
    // Simulate a small async delay for UX
    await new Promise((resolve) => setTimeout(resolve, 600));

    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedEmail === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const user: AuthUser = {
        id: 'admin-001',
        email: ADMIN_EMAIL,
        name: 'Admin',
        role: 'admin',
      };
      persistUser(user);
      set({ user, isAuthenticated: true, error: null, viewingAs: null });
      return true;
    }

    set({ error: 'Invalid email or password. Please try again.' });
    return false;
  },

  signOut: () => {
    persistUser(null);
    set({ user: null, isAuthenticated: false, error: null, viewingAs: null });
  },

  hydrate: () => {
    const user = readPersistedUser();
    if (user) {
      set({ user, isAuthenticated: true });
    }
  },

  startImpersonation: (target) => set({ viewingAs: target }),
  stopImpersonation: () => set({ viewingAs: null }),
}));

export default useAuthStore;
