import { RegisterForm } from "@/components/AuthForms";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata = {
  title: "注册",
};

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
