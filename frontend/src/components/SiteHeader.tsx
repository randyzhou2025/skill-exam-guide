"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import { siteData } from "@/lib/data";

function navClass(path: string, current: string): string {
  return current === path || current.startsWith(`${path}/`) ? "active" : "";
}

function exactNavClass(path: string, current: string): string {
  return current === path ? "active" : "";
}

export function SiteHeader({ variant = "sh" }: { variant?: "landing" | "sh" | "minimal" }) {
  const pathname = usePathname();
  const { ready, user, logout } = useAuth();
  const isAdmin = user?.role === "admin";

  return (
    <header className={`site-header ${variant === "minimal" ? "is-minimal" : ""}`}>
      <div className="container header-inner">
        <Link className="logo" href={variant === "landing" ? "/" : "/sh"}>
          <span className="logo-mark" aria-hidden>
            技
          </span>
          <span className="logo-text">
            <b>{siteData.site.name}</b>
            <span className="logo-sub">{siteData.site.domain} · 上海站</span>
          </span>
        </Link>
        <nav className="nav" aria-label="主导航">
          {variant !== "minimal" && (
            <div className="nav-primary">
              {variant === "landing" && (
                <Link href="/sh" className={navClass("/sh", pathname)}>
                  上海站
                </Link>
              )}
              {variant === "sh" && (
                <Link href="/sh" className={exactNavClass("/sh", pathname)}>
                  首页
                </Link>
              )}
              <Link href="/sh/policy" className={navClass("/sh/policy", pathname)}>
                政策速查
              </Link>
            </div>
          )}
          <div className="nav-account">
            {ready && isAdmin && (
              <Link href="/admin/users" className={navClass("/admin", pathname)}>
                管理后台
              </Link>
            )}
            {ready && user ? (
              <>
                <span className="nav-user">{user.displayName || user.email}</span>
                <Link href="/examprep/settings">设置</Link>
                <button type="button" className="linkish" onClick={logout}>
                  退出
                </button>
                <Link href="/examprep/" className="nav-cta">
                  进入备考
                </Link>
              </>
            ) : (
              ready && (
                <>
                  <Link href={`/login?return=${encodeURIComponent(pathname || "/sh")}`}>登录</Link>
                  <Link href="/register" className="nav-cta">
                    注册
                  </Link>
                </>
              )
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
