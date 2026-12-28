import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

// What we remember about a logged-in user.
export type User = { name: string; email: string };

type AuthState = {
  user: User | null;
  login: (email: string, remember: boolean) => void;
  register: (username: string, email: string) => void;
  logout: () => void;
};

const STORAGE_KEY = "groove.user";
const AuthContext = createContext<AuthState | null>(null);

function loadUser(): User | null {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
  } catch {
    return null;
  }
}

// TEMPORARY fake login: anyone with a valid-looking email gets in.
// Later we replace this with real login through Keycloak (OpenID Connect).
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(loadUser);

  const signIn = (u: User, remember: boolean) => {
    setUser(u);
    if (remember) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
  };

  const login = (email: string, remember: boolean) => {
    const name = email.split("@")[0];
    signIn({ name: name.charAt(0).toUpperCase() + name.slice(1), email }, remember);
  };
  const register = (username: string, email: string) => signIn({ name: username, email }, true);
  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
