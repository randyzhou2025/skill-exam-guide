import Link from "next/link";
import { notFound } from "next/navigation";
import { DetailAnalytics } from "@/components/DetailAnalytics";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getAllExamSlugs, getExamBySlug, siteData } from "@/lib/data";
import {
  classLabel,
  diffLabel,
  parseSourceRefs,
  popLabel,
} from "@/lib/format";
import { absoluteUrl, examDescription, examTitle, pageMetadata } from "@/lib/seo";
import { getSubsidyBreakdown, getSubsidyDisplay } from "@/lib/subsidy";

type StructuredTextMode = "requirements" | "registration" | "level";

type StructuredTextItem = {
  label?: string;
  body: string;
};

const LINK_PATTERN =
  /((?:https?:\/\/)?(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(?:\/[^\s，。；、）)]*)?)/g;

function renderLinkedText(text: string) {
  return text.split(LINK_PATTERN).map((part, index) => {
    if (!part) return null;
    LINK_PATTERN.lastIndex = 0;
    if (!LINK_PATTERN.test(part)) return part;

    LINK_PATTERN.lastIndex = 0;
    const href = part.startsWith("http") ? part : `https://${part}`;
    return (
      <a key={`${part}-${index}`} href={href} target="_blank" rel="noopener noreferrer">
        {part}
      </a>
    );
  });
}

function parseStructuredItem(text: string, fallbackLabel: string, index: number): StructuredTextItem {
  const clean = text.replace(/[。；]\s*$/, "").trim();
  const bracketLabel = clean.match(/^【([^】]+)】\s*(.+)$/);
  if (bracketLabel) {
    return {
      label: bracketLabel[1],
      body: bracketLabel[2].replace(/^[:：]\s*/, ""),
    };
  }

  const colonLabel = clean.match(/^([^：:]{2,18})[：:]\s*(.+)$/);
  if (colonLabel) {
    return {
      label: colonLabel[1].trim(),
      body: colonLabel[2].trim(),
    };
  }

  const leadLabel = clean.match(/^(团体申报|个人报名|机构代办|单位申报)(.+)$/);
  if (leadLabel) {
    return {
      label: leadLabel[1],
      body: leadLabel[2].replace(/^[，,：:]\s*/, ""),
    };
  }

  return {
    label: index === 0 ? fallbackLabel : undefined,
    body: clean,
  };
}

function parseStructuredText(
  text: string,
  mode: StructuredTextMode,
  fallbackLabel: string
): StructuredTextItem[] {
  const normalized = text.replace(/\s+/g, " ").trim();
  const chunks =
    mode === "level"
      ? text
          .split(/\n\s*\n/)
          .map((part) => part.replace(/\s+/g, " ").trim())
      : mode === "requirements"
      ? normalized.split(/。\s*(?=(?:五级|四级|三级|二级|一级|初级|中级|高级|危险化学品|低压|高压))/)
      : normalized.split(/；\s*|。\s*(?=(?:上海|团体|个人|进入|通过|准考证|受理时间|按|机构|报名入口|指南|链接))/);

  return chunks
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk, index) => parseStructuredItem(chunk, fallbackLabel, index));
}

function StructuredTextList({
  text,
  mode,
  fallbackLabel,
}: {
  text: string;
  mode: StructuredTextMode;
  fallbackLabel: string;
}) {
  const items = parseStructuredText(text, mode, fallbackLabel);

  return (
    <ul className="structured-list">
      {items.map((item, index) => (
        <li
          key={`${item.label ?? "item"}-${index}`}
          className={item.label ? undefined : "is-unlabeled"}
        >
          {item.label && <span className="structured-label">{item.label}</span>}
          <span className="structured-body">{renderLinkedText(item.body)}</span>
        </li>
      ))}
    </ul>
  );
}

export function generateStaticParams() {
  return getAllExamSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const exam = getExamBySlug(params.slug);
  if (!exam) return { title: "未找到" };
  return pageMetadata({
    title: examTitle(exam),
    description: examDescription(exam),
    path: `/sh/exams/${exam.slug}`,
  });
}

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

function examJsonLd(exam: NonNullable<ReturnType<typeof getExamBySlug>>) {
  const url = absoluteUrl(`/sh/exams/${exam.slug}`);
  const questions = [
    {
      name: `上海${exam.name}可以个人报名吗？`,
      text: exam.personalRegistration,
    },
    {
      name: `上海${exam.name}报名条件是什么？`,
      text: exam.requirements,
    },
    {
      name: `上海${exam.name}怎么报名？`,
      text: exam.registration,
    },
    {
      name: `上海${exam.name}考试费用是多少？`,
      text: exam.examFee,
    },
    {
      name: `上海${exam.name}补贴金额是多少？`,
      text: exam.subsidySummary,
    },
  ];

  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "上海站",
          item: absoluteUrl("/sh"),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: exam.name,
          item: url,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: questions.map((q) => ({
        "@type": "Question",
        name: q.name,
        acceptedAnswer: {
          "@type": "Answer",
          text: q.text,
        },
      })),
    },
  ];
}

export default function ExamDetailPage({ params }: { params: { slug: string } }) {
  const exam = getExamBySlug(params.slug);
  if (!exam) notFound();

  const display = getSubsidyDisplay(exam);
  const breakdown = getSubsidyBreakdown(exam);
  const hasStackedSupport = display.layers.length > 1;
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
      {examJsonLd(exam).map((data, index) => (
        <JsonLd key={index} data={data} />
      ))}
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
                <h2>市级技能提升补贴</h2>
                <p>{exam.subsidySummary}</p>
                <div className="highlight-box">
                  报名和考试费需要先按机构要求缴纳。考过并拿到证书后，再在 12 个月内通过随申办申请补贴。
                  在职人员通常按 80% 发放。
                </div>
              </div>

              {hasStackedSupport && (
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
                          <td style={{ fontSize: "0.82rem" }}>按上表项目分别申请，以审核为准</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p style={{ fontSize: "0.9rem" }}>
                    上表只展示已核验到可叠加的资助项；未列出的工会或区级补贴，不默认计入该项目。
                  </p>
                  <div className="highlight-box">
                    工会资助、区级补贴与人社市补是不同政策，适用工种和申请条件不一样，须按对应政策单独审核。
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
                  <StructuredTextList
                    text={exam.registrationByLevel}
                    mode="level"
                    fallbackLabel="等级说明"
                  />
                </div>
              )}

              <div className="info-block">
                <h2>官方认定 / 考试费（报名时）</h2>
                <p>{renderLinkedText(exam.examFee)}</p>
              </div>
              <div className="info-block">
                <h2>报名条件</h2>
                <StructuredTextList
                  text={exam.requirements}
                  mode="requirements"
                  fallbackLabel="基础条件"
                />
              </div>
              <div className="info-block">
                <h2>如何报名</h2>
                <StructuredTextList
                  text={exam.registration}
                  mode="registration"
                  fallbackLabel="报名方式"
                />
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
                <h2>资料来源</h2>
                <ul>{sourceLinks}</ul>
              </div>
            </div>
            <aside>
              <div className="info-block side-card">
                <h2>快速摘要</h2>
                <ul>
                  <li>
                    <strong>{hasStackedSupport ? "最高可领：" : "市级补贴："}</strong>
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
