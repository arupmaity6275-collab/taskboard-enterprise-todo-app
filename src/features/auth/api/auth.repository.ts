import { simulateNetwork } from '@/shared/lib/simulateNetwork';
import type { AuthCredentials, AuthSession } from '../types/auth.types';

/**
 * Repository layer for authentication.
 * Today: validates against a single dummy account and fabricates a session.
 * Tomorrow: replace the body of `login` with
 *   const { data } = await httpClient.post<AuthSession>('/auth/login', credentials);
 *   return data;
 * — nothing above this layer (Service, hooks, pages) needs to change.
 */
const DUMMY_ACCOUNT = {
  email: 'demo@taskboard.io',
  password: 'password123',
};

export const authRepository = {
  async login(credentials: AuthCredentials): Promise<AuthSession> {
    return simulateNetwork(
      (() => {
        // Any non-empty email is accepted to keep the demo frictionless;
        // only password length is validated, for a realistic error path.
        if (credentials.password.length < 6) {
          throw new Error('Password must be at least 6 characters.');
        }
        const session: AuthSession = {
          token: `dummy_token_${Date.now()}`,
          user: {
            id: 'user_1',
            name: credentials.email.split('@')[0] || 'Demo User',
            email: credentials.email || DUMMY_ACCOUNT.email,
            avatarInitials: (credentials.email[0] ?? 'D').toUpperCase(),
            role: 'admin',
          },
        };
        return session;
      })(),
      { delayMs: 600 },
    );
  },

  async logout(): Promise<void> {
    return simulateNetwork(undefined, { delayMs: 200 });
  },
};
