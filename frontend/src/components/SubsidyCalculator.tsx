"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { LEVEL_OPTIONS, NO_LEVEL_SLUGS, siteData } from "@/lib/data";
import { classDescription, getSubsidyAmount } from "@/lib/subsidy";
import type { SkillLevel } from "@/lib/types";

export function SubsidyCalculator() {
  const [slug, setSlug] = useState(siteData.exams[0]?.slug ?? "");
  const [level, setLevel] = useState<SkillLevel>("l4");
  const [employed, setEmployed] = useState(true);

  const exam = useMemo(() => siteData.exams.find((e) => e.slug === slug), [slug]);
  const noLevel = exam ? NO_LEVEL_SLUGS.has(exam.slug) : false;
  const effectiveLevel: SkillLevel = noLevel ? "noLevel" : level;
  const standard = exam ? getSubsidyAmount(exam, effectiveLevel) : 0;
  const employedAmount = employed ? Math.round(standard * 0.8) : standard;

  return (
    <div className="calc-shell">
      <div className="calc-form">
        <div className="form-field">
          <label htmlFor="exam">选择工种</label>
          <select id="exam" value={slug} onChange={(e) => setSlug(e.target.value)}>
            {siteData.exams.map((e) => (
              <option key={e.slug} value={e.slug}>
                {e.name}
              </option>
            ))}
          </select>
        </div>
        {exam && (
          <p style={{ fontSize: "0.88rem", color: "var(--muted)", marginBottom: 16 }}>
            补贴类别：{classDescription(exam.subsidyClass)}
          </p>
        )}
        {!noLevel && (
          <div className="form-field">
            <label>目标等级</label>
            <div className="seg">
              {LEVEL_OPTIONS.map((o) => (
                <button
                  key={o.key}
                  type="button"
                  className={level === o.key ? "on" : ""}
                  onClick={() => setLevel(o.key)}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="toggle-row">
          <span>我是在职人员申领（通常按 80% 发放）</span>
          <label className="switch">
            <input
              type="checkbox"
              checked={employed}
              onChange={(e) => setEmployed(e.target.checked)}
              aria-label="在职申领"
            />
            <span className="track" />
          </label>
        </div>
      </div>

      {exam && standard > 0 ? (
        <div className="calc-result">
          <div className="badges">
            <span className="badge">{classDescription(exam.subsidyClass)}</span>
            {!noLevel && (
              <span className="badge">{LEVEL_OPTIONS.find((o) => o.key === level)?.label}</span>
            )}
          </div>
          <div className="amount-row">
            <div>
              <div className="amount-label">目录标准（100%）</div>
              <div className="amount">¥{standard.toLocaleString()}</div>
            </div>
            {employed && (
              <div>
                <div className="amount-label">在职预计（×80%）</div>
                <div className="amount hero-amount">¥{employedAmount.toLocaleString()}</div>
              </div>
            )}
          </div>
          <p className="note">
            补贴为<strong>考后申领</strong>，不是报名减免；具体以随申办审核为准。
          </p>
          {exam.slug === "internet-marketer" && (
            <div className="highlight-box">
              {exam.subsidySummary.includes("技岗匹配")
                ? exam.subsidySummary
                : "申领时可能需技岗匹配材料。"}
            </div>
          )}
          <Link
            className="btn btn-ghost-light"
            href={`/sh/exams/${exam.slug}`}
            style={{ marginTop: 18 }}
          >
            查看该工种详情 →
          </Link>
        </div>
      ) : (
        <div className="calc-empty">
          <p>选择工种与等级后，这里会显示你预计可申领的补贴金额。</p>
        </div>
      )}
    </div>
  );
}
