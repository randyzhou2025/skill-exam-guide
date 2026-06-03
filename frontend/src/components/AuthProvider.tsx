"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { apiFetch, getToken, setToken } from "@/lib/api";
import type { AuthUser } from "@/lib/types";

interface AuthState {
  ready: boolean;
  user: AuthUser | null;
  token: string | null;
  login: (token: string, user: AuthUser) => void;
  logout: () => void;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setTokenState] = useState<string | null>(null);

  const logout = useCallback(() => {
    setToken(null);
    setTokenState(null);
    setUser(null);
  }, []);

  const login = useCallback((t: string, u: AuthUser) => {
    setToken(t);
    setTokenState(t);
    setUser(u);
  }, []);

  const refresh = useCallback(async () => {
    const t = getToken();
    if (!t) {
      setTokenState(null);
      setUser(null);
      setReady(true);
      return;
    }
    try {
      const res = await apiFetch("/api/auth/me", {}, t);
      if (!res.ok) {
        logout();
        return;
      }
      const data = (await res.json()) as { user: AuthUser };
      setTokenState(t);
      setUser(data.user);
    } catch {
      logout();
    } finally {
      setReady(true);
    }
  }, [logout]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const value = useMemo(
    () => ({ ready, user, token, login, logout, refresh }),
    [ready, user, token, login, logout, refresh]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
