// TODO: заменить на Zustand store для auth-state

export interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  role: "admin" | "user" | null;
}

let authState: AuthState = {
  isAuthenticated: false,
  token: null,
  role: null,
};

export function getAuthState(): AuthState {
  return authState;
}

export function setAuthState(next: AuthState): void {
  authState = next;
}

