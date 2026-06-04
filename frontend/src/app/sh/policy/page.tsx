import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { siteData } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "上海技能提升补贴政策速查",
  description: "查看上海2026职业技能提升补贴A/B/C分类标准、申领比例、工会资助和区级补贴判断方法。",
  path: "/sh/policy",
});

export default function PolicyPage() {
  return (
    <>
      <SiteHeader variant="sh" />
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="section-kicker">政策速查</span>
            <h1>2026 上海技能提升补贴速查</h1>
            <p>补贴标准 · 关键结论 · 费用避坑</p>
          </div>
        </section>

        <section>
          <div className="container">
            <h2 className="section-title">A/B/C 补贴标准（全额基准）</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>分类</th>
                    <th>五级</th>
                    <th>四级</th>
                    <th>三级</th>
                    <th>二级</th>
                    <th>一级</th>
                    <th>不分等级</th>
                  </tr>
                </thead>
                <tbody>
                  {siteData.subsidyTable.map((r) => (
                    <tr key={r.class}>
                      <td>{r.class}</td>
                      <td>{r.l5}</td>
                      <td>{r.l4}</td>
                      <td>{r.l3}</td>
                      <td>{r.l2}</td>
                      <td>{r.l1}</td>
                      <td>{r.noLevel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="highlight-box" style={{ marginTop: 16 }}>
              在职人员通常按 80% 发放；灵活就业/失业等重点群体可按 100%。证书核发后 12 个月内申请（养老/家政
              24 个月）。
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <h2 className="section-title">可叠加资助怎么判断</h2>
            <p className="section-desc" style={{ marginBottom: 16 }}>
              {siteData.subsidyLayers.intro}
            </p>
            <div className="info-block" style={{ marginBottom: 16 }}>
              <p>{siteData.subsidyLayers.ratio}</p>
            </div>
            <h3 className="section-title" style={{ fontSize: "1.1rem" }}>
              市总工会职工技能等级晋升资助
            </h3>
            <div className="table-wrap" style={{ margin: "12px 0 16px" }}>
              <table>
                <thead>
                  <tr>
                    <th>晋升等级</th>
                    <th>资助金额</th>
                  </tr>
                </thead>
                <tbody>
                  {siteData.subsidyLayers.union.map((u) => (
                    <tr key={u.level}>
                      <td>{u.level}</td>
                      <td>{u.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ fontSize: "0.9rem", color: "var(--muted)", marginBottom: 16 }}>
              {siteData.subsidyLayers.unionNote}
            </p>
            <div className="highlight-box">{siteData.subsidyLayers.district}</div>
          </div>
        </section>

        <section>
          <div className="container">
            <h2 className="section-title">费用识别与避坑</h2>
            <div className="grid grid-2">
              {siteData.feeTips.map((t) => (
                <div className="card" key={t.slice(0, 24)}>
                  <p>{t}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <h2 className="section-title">未纳入主表的项目</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>项目</th>
                    <th>原因</th>
                  </tr>
                </thead>
                <tbody>
                  {siteData.excluded.map((e) => (
                    <tr key={e.name}>
                      <td>{e.name}</td>
                      <td>{e.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <h2 className="section-title">资料来源</h2>
            <div className="info-block">
              <ul style={{ listStyle: "none", padding: 0 }}>
                {siteData.sources.map((s) => (
                  <li key={s.ref} style={{ marginBottom: 10 }}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">
                      [{s.ref}] {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
