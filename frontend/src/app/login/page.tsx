import { Suspense } from "react";
import { LoginForm } from "@/components/AuthForms";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "登录",
  description: "技能考账号登录。",
  path: "/login",
  noIndex: true,
});

export default function LoginPage() {
  return (
    <>
      <SiteHeader variant="minimal" />
      <main className="auth-page">
        <Suspense>
          <LoginForm />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
