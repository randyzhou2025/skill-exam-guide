import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function ExamNotFound() {
  return (
    <>
      <SiteHeader variant="sh" />
      <main className="container" style={{ padding: "48px 20px" }}>
        <h1>未找到该项目</h1>
        <p style={{ color: "var(--muted)", margin: "12px 0 24px" }}>链接可能有误，或该项目已移出目录。</p>
        <Link className="btn btn-primary" href="/sh">
          返回上海站首页
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
