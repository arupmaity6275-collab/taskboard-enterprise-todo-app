export interface User {
  id: string;
  name: string;
  email: string;
  avatarInitials: string;
  role: 'admin' | 'member';
}

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface AuthSession {
  user: User;
  token: string;
}
