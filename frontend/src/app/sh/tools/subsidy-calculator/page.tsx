import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SubsidyCalculator } from "@/components/SubsidyCalculator";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "上海技能提升补贴计算器",
  description: "选择工种、等级和申领身份，估算上海职业技能提升补贴金额和在职人员80%参考金额。",
  path: "/sh/tools/subsidy-calculator",
});

export default function SubsidyCalculatorPage() {
  return (
    <>
      <SiteHeader variant="sh" />
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="section-kicker">免费工具</span>
            <h1>补贴计算器</h1>
            <p>选工种与等级，立即估算考后可申领的补贴金额。</p>
          </div>
        </section>
        <section>
          <div className="container">
            <SubsidyCalculator />
            <p className="footer-disclaimer" style={{ marginTop: 32, color: "var(--muted)" }}>
              结果仅供参考，不构成官方承诺；实际补贴以主管部门审核与随申办办理结果为准。
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
