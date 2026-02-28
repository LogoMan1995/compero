// TODO: реализовать проверку авторизации и роли admin

export interface AuthContext {
  userId: string;
  role: "admin" | "user";
}

export function requireAuth(_token: string | null): AuthContext {
  throw new Error("requireAuth not implemented yet");
}

export function requireAdmin(_token: string | null): AuthContext {
  throw new Error("requireAdmin not implemented yet");
}

