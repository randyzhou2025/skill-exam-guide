import Link from "next/link";
import { ExamCard } from "@/components/ExamCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ToolsSection } from "@/components/ToolsSection";
import { siteData } from "@/lib/data";
import { getCardSubsidyTotal, getOverallMaxSubsidy } from "@/lib/subsidy";

export const metadata = {
  title: "上海站",
};

export default function ShHomePage() {
  const maxSubsidy = getOverallMaxSubsidy();
  const personalCount = siteData.exams.filter((e) => e.personalAllowed).length;
  const sortedExams = [...siteData.exams].sort(
    (a, b) => getCardSubsidyTotal(b) - getCardSubsidyTotal(a)
  );

  return (
    <>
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
                <span className="hl">路径、费用、补贴</span>一次看清
              </h1>
              <p className="lead">
                独立核验报名主体与官方认定费，每条信息附原始出处。先查再考，别把培训费当成报名费。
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

        <div className="stat-band">
          <div className="container">
            <div className="stat-card">
              <div className="stat-num">{siteData.site.examCount}</div>
              <div className="stat-label">收录热门项目</div>
            </div>
            <div className="stat-card">
              <div className="stat-num money">¥{maxSubsidy.toLocaleString()}</div>
              <div className="stat-label">单项最高叠加（市+工会+区）</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">{personalCount}</div>
              <div className="stat-label">个人可直接报名</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">100%</div>
              <div className="stat-label">信息附官方出处</div>
            </div>
          </div>
        </div>

        <section id="exams" className="catalog-section">
          <div className="container">
            <div className="section-head">
              <span className="section-kicker">热门项目</span>
              <h2 className="section-title">上海 2026 补贴目录内热门考试</h2>
              <p className="section-desc">按最高可叠加补贴由高到低排序，点击查看构成明细与原始出处。</p>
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
