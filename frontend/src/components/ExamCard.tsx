import Link from "next/link";
import type { Exam } from "@/lib/types";
import { classLabel, feePreview, popLabel } from "@/lib/format";
import { getCardSubsidyTotal, getSubsidyDisplay } from "@/lib/subsidy";

export function ExamCard({ exam }: { exam: Exam }) {
  const display = getSubsidyDisplay(exam);
  const total = getCardSubsidyTotal(exam);
  return (
    <Link
      className={`card exam-card cls-${exam.subsidyClass.toLowerCase()}`}
      href={`/sh/exams/${exam.slug}`}
    >
      <div className="badges">
        <span className={`badge badge-${exam.subsidyClass.toLowerCase()}`}>
          {classLabel(exam.subsidyClass)}
        </span>
        <span className={`badge ${exam.personalAllowed ? "badge-yes" : "badge-no"}`}>
          {exam.personalAllowed ? "个人可报" : "需机构代报"}
        </span>
        <span className="badge badge-neutral">{popLabel(exam.popularityLevel)}热度</span>
      </div>
      <h3>{exam.name}</h3>
      <div className="money-row">
        <span className="money-label">{display.layers.length > 1 ? "最高可领" : "市级补贴"}</span>
        <span className="money-amount">
          {total > 0 ? `¥${total.toLocaleString()}` : "见详情"}
        </span>
      </div>
      {display.cardNote && (
        <p className="meta" style={{ marginTop: -4 }}>
          {display.cardNote}
        </p>
      )}
      <div className="fee-line">认定/考试费：{feePreview(exam)}</div>
      <span className="more">查看详情 →</span>
    </Link>
  );
}
