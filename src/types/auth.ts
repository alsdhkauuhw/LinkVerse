export interface AuthState {
  passwordHash: string | null;
  isSetup: boolean;
}

export const AUTH_STORAGE_KEY = 'linkverse_auth';
export const AUTH_SESSION_KEY = 'linkverse_session';
