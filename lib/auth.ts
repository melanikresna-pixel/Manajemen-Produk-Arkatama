export const TOKEN_KEY = "pm_token";
export const USER_KEY = "pm_user";

export type AuthUser = {
  id: number;
  username: string;
  email: string;
  token: string;
};

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setSession(user: AuthUser) {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEY, user.token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

/** Alias kompatibel dengan pemakaian di seluruh aplikasi. */
export const signIn = setSession;

export function getUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function logout() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

/** Alias kompatibel dengan pemakaian di seluruh aplikasi. */
export const signOut = logout;
