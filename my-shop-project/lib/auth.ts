// TODO: реализовать логику bcrypt + JWT

export async function hashPassword(_password: string): Promise<string> {
  throw new Error("hashPassword not implemented yet");
}

export async function verifyPassword(
  _password: string,
  _hash: string
): Promise<boolean> {
  throw new Error("verifyPassword not implemented yet");
}

export function generateJwt(_payload: unknown): string {
  throw new Error("generateJwt not implemented yet");
}

export function verifyJwt<T = unknown>(_token: string): T {
  throw new Error("verifyJwt not implemented yet");
}

