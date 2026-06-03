import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SubsidyCalculator } from "@/components/SubsidyCalculator";

export const metadata = {
  title: "补贴计算器",
};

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
