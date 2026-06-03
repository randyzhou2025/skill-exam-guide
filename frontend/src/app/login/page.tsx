import { Suspense } from "react";
import { LoginForm } from "@/components/AuthForms";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata = {
  title: "登录",
};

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
