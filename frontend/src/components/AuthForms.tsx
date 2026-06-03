"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import { apiFetch } from "@/lib/api";
import type { AuthUser } from "@/lib/types";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const returnTo = searchParams.get("return") || "/sh";

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await apiFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = (await res.json()) as { error?: string; token?: string; user?: AuthUser };
      if (!res.ok) {
        setError(data.error ?? "登录失败");
        return;
      }
      if (!data.token || !data.user) {
        setError("响应无效");
        return;
      }
      login(data.token, data.user);
      router.replace(returnTo.startsWith("/") ? returnTo : "/sh");
    } catch {
      setError("网络错误，请稍后重试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth-card" onSubmit={onSubmit}>
      <h1>登录</h1>
      <p className="sub">使用技能考 / ExamMaster 统一账号</p>
      {error && <p className="form-error">{error}</p>}
      <div className="form-field">
        <label htmlFor="email">邮箱</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="form-field">
        <label htmlFor="password">密码</label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button className="btn btn-primary" type="submit" disabled={loading} style={{ width: "100%" }}>
        {loading ? "登录中…" : "登录"}
      </button>
      <p style={{ marginTop: 16, fontSize: "0.9rem", color: "var(--muted)" }}>
        还没有账号？<Link href="/register">注册</Link>
      </p>
    </form>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await apiFetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({
          email: email.trim(),
          password,
          displayName: displayName.trim() || undefined,
        }),
      });
      const data = (await res.json()) as { error?: string; token?: string; user?: AuthUser };
      if (!res.ok) {
        setError(data.error ?? "注册失败");
        return;
      }
      if (!data.token || !data.user) {
        setError("响应无效");
        return;
      }
      login(data.token, data.user);
      router.replace("/sh");
    } catch {
      setError("网络错误，请稍后重试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth-card" onSubmit={onSubmit}>
      <h1>注册</h1>
      <p className="sub">注册后可使用 ExamMaster 备考工具（需订阅授权）</p>
      {error && <p className="form-error">{error}</p>}
      <div className="form-field">
        <label htmlFor="email">邮箱</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="form-field">
        <label htmlFor="displayName">昵称（可选）</label>
        <input
          id="displayName"
          type="text"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
        />
      </div>
      <div className="form-field">
        <label htmlFor="password">密码（至少 8 位）</label>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button className="btn btn-primary" type="submit" disabled={loading} style={{ width: "100%" }}>
        {loading ? "注册中…" : "注册"}
      </button>
      <p style={{ marginTop: 16, fontSize: "0.9rem", color: "var(--muted)" }}>
        已有账号？<Link href="/login">登录</Link>
      </p>
    </form>
  );
}
