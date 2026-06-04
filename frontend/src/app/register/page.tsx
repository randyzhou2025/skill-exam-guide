import { RegisterForm } from "@/components/AuthForms";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "注册",
  description: "技能考账号注册。",
  path: "/register",
  noIndex: true,
});

export default function RegisterPage() {
  return (
    <>
      <SiteHeader variant="minimal" />
      <main className="auth-page">
        <RegisterForm />
      </main>
      <SiteFooter />
    </>
  );
}
