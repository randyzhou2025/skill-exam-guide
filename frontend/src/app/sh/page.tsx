import Link from "next/link";
import { ExamCard } from "@/components/ExamCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ToolsSection } from "@/components/ToolsSection";
import { siteData } from "@/lib/data";
import { absoluteUrl, pageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";
import { getCardSubsidyTotal } from "@/lib/subsidy";

export const metadata = pageMetadata({
  title: "上海职业技能补贴考试报名指南",
  description: "查询上海2026职业技能补贴目录内热门考试，比较报名条件、考试费用、补贴金额和个人报名路径。",
  path: "/sh",
});

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function ShHomePage() {
  const sortedExams = [...siteData.exams].sort(
    (a, b) => getCardSubsidyTotal(b) - getCardSubsidyTotal(a)
  );
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "上海2026职业技能补贴目录内热门考试",
    itemListElement: sortedExams.map((exam, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: exam.fullName,
      url: absoluteUrl(`/sh/exams/${exam.slug}`),
    })),
  };
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "zh-CN",
    description: "上海职业技能考试报名条件、考试费用、技能提升补贴金额和个人报名路径查询。",
  };

  return (
    <>
      <JsonLd data={websiteJsonLd} />
      <JsonLd data={itemListJsonLd} />
      <SiteHeader variant="sh" />
      <main>
        <section className="spotlight">
          <div className="container">
            <div className="spotlight-inner">
              <span className="eyebrow">
                <span className="dot" />
                {siteData.site.policyVersion} 目录 · 持续更新
              </span>
              <h1>
                上海技能考试，
                <br />
                <span className="hl">路径、费用、补贴</span>
                <span className="hero-title-tail">一次看清</span>
              </h1>
              <p className="lead">
                先看报名路径、考试费用和补贴金额，再决定考哪个证。
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#exams">
                  浏览热门项目
                </a>
                <Link className="btn btn-ghost-light" href="/sh/tools/subsidy-calculator">
                  估算我能领多少
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="exams" className="catalog-section">
          <div className="container">
            <div className="section-head">
              <span className="section-kicker">热门项目</span>
              <h2 className="section-title">上海 2026 补贴目录内热门考试</h2>
            </div>
            <div className="grid grid-3">
              {sortedExams.map((exam) => (
                <ExamCard key={exam.slug} exam={exam} />
              ))}
            </div>
          </div>
        </section>

        <ToolsSection />
      </main>
      <SiteFooter />
    </>
  );
}
