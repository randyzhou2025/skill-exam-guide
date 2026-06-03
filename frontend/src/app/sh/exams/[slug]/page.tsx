import Link from "next/link";
import { notFound } from "next/navigation";
import { DetailAnalytics } from "@/components/DetailAnalytics";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getAllExamSlugs, getExamBySlug, siteData } from "@/lib/data";
import {
  classLabel,
  diffLabel,
  linkifyText,
  parseSourceRefs,
  popLabel,
} from "@/lib/format";
import { getSubsidyBreakdown, getSubsidyDisplay } from "@/lib/subsidy";

export function generateStaticParams() {
  return getAllExamSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const exam = getExamBySlug(params.slug);
  if (!exam) return { title: "未找到" };
  return { title: exam.name };
}

export default function ExamDetailPage({ params }: { params: { slug: string } }) {
  const exam = getExamBySlug(params.slug);
  if (!exam) notFound();

  const display = getSubsidyDisplay(exam);
  const breakdown = getSubsidyBreakdown(exam);
  const refs = parseSourceRefs(exam.sourceRefs);
  const sourceLinks = refs
    .map((r) => {
      const s = siteData.sources.find((x) => x.ref === r);
      return s ? (
        <li key={r}>
          <a href={s.url} target="_blank" rel="noopener noreferrer">
            [{r}] {s.title}
          </a>
        </li>
      ) : null;
    })
    .filter(Boolean);

  return (
    <>
      <DetailAnalytics slug={exam.slug} />
      <SiteHeader variant="sh" />
      <main>
        <div className="container">
          <div className="detail-hero">
            <div className="badges">
              <span className={`badge badge-${exam.subsidyClass.toLowerCase()}`}>
                {classLabel(exam.subsidyClass)}
              </span>
              <span className={`badge ${exam.personalAllowed ? "badge-yes" : "badge-no"}`}>
                {exam.personalAllowed ? "个人可报" : "需机构代报"}
              </span>
              <span className="badge badge-neutral">热门 {popLabel(exam.popularityLevel)}</span>
              <span className="badge badge-neutral">难度 {diffLabel(exam.difficultyLevel)}</span>
            </div>
            <h1>{exam.fullName}</h1>
            <p style={{ color: "var(--muted)" }}>{exam.personalRegistration}</p>
          </div>

          <div className="detail-grid">
            <div>
              <div className="info-block">
                <h2>技能提升补贴（考后申领 · 市级）</h2>
                <p>{exam.subsidySummary}</p>
                <div className="highlight-box">
                  市级补贴≠报名费，须<strong>先取得证书</strong>后 12 个月内通过随申办申请。在职人员通常按
                  80% 发放；公务员、事业单位非技能岗位等通常不在范围。
                </div>
              </div>

              {display.layers.length > 0 && (
                <div className="info-block">
                  <h2>
                    「最高可领 ¥{display.totalFull.toLocaleString()}」怎么构成（以
                    {display.refLevelLabel}为例）
                  </h2>
                  <p>{display.rationale}</p>
                  <div className="table-wrap" style={{ margin: "12px 0" }}>
                    <table>
                      <thead>
                        <tr>
                          <th>资助层级</th>
                          <th>全额参考</th>
                          <th>在职参考</th>
                          <th>说明</th>
                        </tr>
                      </thead>
                      <tbody>
                        {display.layers.map((layer) => (
                          <tr key={layer.name}>
                            <td>{layer.name}</td>
                            <td>¥{layer.amountFull.toLocaleString()}</td>
                            <td>
                              {layer.amountEmployed != null
                                ? `¥${layer.amountEmployed.toLocaleString()}`
                                : "—"}
                            </td>
                            <td style={{ fontSize: "0.82rem", color: "var(--muted)" }}>
                              {layer.note}
                            </td>
                          </tr>
                        ))}
                        <tr className="is-top">
                          <td>
                            <strong>叠加合计</strong>
                          </td>
                          <td>
                            <strong>¥{display.totalFull.toLocaleString()}</strong>
                          </td>
                          <td>
                            <strong>¥{display.totalEmployed.toLocaleString()}</strong>
                          </td>
                          <td style={{ fontSize: "0.82rem" }}>三层须分别申请，以审核为准</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p style={{ fontSize: "0.9rem" }}>
                    以<strong>在职人员、浦东新区、工会会员</strong>为例：市补 2600 + 工会 800 + 浦东区补
                    1440（1800×80%）≈ <strong>¥4,840</strong>。失业等按 100% 市补时，浦东全叠加最高约{" "}
                    <strong>¥5,850</strong>。区级标准因区而异，多数区暂无统一公开标准。
                  </p>
                  <div className="highlight-box">
                    工会资助与人社市补是<strong>两套独立政策</strong>，符合条件可都申请。详见{" "}
                    <Link href="/sh/policy">政策速查</Link> 或{" "}
                    <Link href="/sh/tools/subsidy-calculator">补贴计算器</Link>（市补部分）。
                  </div>
                </div>
              )}

              {breakdown.rows.length > 0 && (
                <div className="info-block">
                  <h2>市级补贴各等级对照（100% 基准）</h2>
                  <p>目录中一级市补最高，但能否报考该等级是另一回事——见下方「各等级报名方式」。</p>
                  <div className="table-wrap" style={{ margin: "12px 0" }}>
                    <table>
                      <thead>
                        <tr>
                          <th>等级</th>
                          <th>市级全额标准</th>
                          <th>个人能否直接报</th>
                        </tr>
                      </thead>
                      <tbody>
                        {breakdown.rows.map((r) => (
                          <tr
                            key={r.label}
                            className={r.label === breakdown.refLevelLabel ? "is-top" : ""}
                          >
                            <td>
                              {r.label}
                              {r.label === breakdown.refLevelLabel && (
                                <span className="badge badge-a" style={{ marginLeft: 8 }}>
                                  卡片基准
                                </span>
                              )}
                            </td>
                            <td>¥{r.amount.toLocaleString()}</td>
                            <td>
                              {r.personalAllowed === true && (
                                <span className="badge badge-yes">可个人报</span>
                              )}
                              {r.personalAllowed === false && (
                                <span className="badge badge-no">通常不可个人报</span>
                              )}
                              {r.personalAllowed === undefined && (
                                <span className="badge badge-neutral">见报名方式</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {exam.registrationByLevel && (
                <div className="info-block">
                  <h2>各等级报名方式（个人 vs 团体）</h2>
                  {exam.registrationByLevel.split("\n\n").map((para) => (
                    <p key={para.slice(0, 40)} style={{ marginBottom: 12, whiteSpace: "pre-line" }}>
                      {para}
                    </p>
                  ))}
                </div>
              )}

              <div className="info-block">
                <h2>官方认定 / 考试费（报名时）</h2>
                <p dangerouslySetInnerHTML={{ __html: linkifyText(exam.examFee) }} />
              </div>
              <div className="info-block">
                <h2>报名条件</h2>
                <p>{exam.requirements}</p>
              </div>
              <div className="info-block">
                <h2>如何报名</h2>
                <p dangerouslySetInnerHTML={{ __html: linkifyText(exam.registration) }} />
              </div>
              <div className="info-block">
                <h2>热门程度与难度</h2>
                <p>
                  <strong>热度：</strong>
                  {exam.popularity}
                </p>
                <p style={{ marginTop: 8 }}>
                  <strong>难度：</strong>
                  {exam.difficulty}
                </p>
              </div>
              <div className="info-block">
                <h2>官方出处</h2>
                <ul>{sourceLinks}</ul>
              </div>
            </div>
            <aside>
              <div className="info-block side-card">
                <h2>快速摘要</h2>
                <ul>
                  <li>
                    <strong>最高可领（叠加）：</strong>
                    <span style={{ color: "var(--money)", fontWeight: 800 }}>
                      ¥{display.totalFull.toLocaleString()}
                    </span>
                  </li>
                  <li>
                    <strong>在职参考：</strong>¥{display.totalEmployed.toLocaleString()}
                  </li>
                  <li>
                    <strong>基准等级：</strong>
                    {display.refLevelLabel}
                  </li>
                  <li>
                    <strong>补贴分类：</strong>
                    {exam.subsidyClass} 类
                  </li>
                  <li>
                    <strong>个人报名：</strong>
                    {exam.personalAllowed ? "三四级可；高等级见正文" : "需机构"}
                  </li>
                  <li>
                    <strong>政策版本：</strong>
                    {siteData.site.policyVersion}
                  </li>
                  <li>
                    <strong>核实日期：</strong>
                    {siteData.site.updatedAt}
                  </li>
                </ul>
                {exam.slug === "ai-trainer" && (
                  <Link
                    className="btn btn-primary"
                    href="/examprep/"
                    style={{ width: "100%", marginTop: 12 }}
                  >
                    备考此证 →
                  </Link>
                )}
                <Link className="btn btn-outline" href="/sh" style={{ width: "100%", marginTop: 12 }}>
                  ← 返回列表
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
