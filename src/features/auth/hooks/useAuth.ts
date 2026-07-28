import { useMutation } from '@tanstack/react-query';
import { useAppDispatch, useAppSelector } from '@/shared/store/hooks';
import { authRepository } from '../api/auth.repository';
import { sessionEstablished, sessionCleared } from '../store/authSlice';
import type { AuthCredentials } from '../types/auth.types';

/**
 * Feature-level facade for authentication. Pages should only ever talk to
 * this hook — never import the repository or dispatch auth actions directly.
 */
export function useAuth() {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const loginMutation = useMutation({
    mutationFn: (credentials: AuthCredentials) => authRepository.login(credentials),
    onSuccess: (session) => {
      dispatch(sessionEstablished(session));
    },
  });

  const logout = async () => {
    await authRepository.logout();
    dispatch(sessionCleared());
  };

  return {
    user,
    isAuthenticated,
    login: loginMutation.mutateAsync,
    isLoggingIn: loginMutation.isPending,
    loginError: loginMutation.error as Error | null,
    logout,
  };
}
