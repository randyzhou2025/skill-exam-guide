import type { Exam } from "@/lib/types";

const CLASS_LABELS: Record<string, string> = {
  A: "A类 重点支持",
  B: "B类 急需紧缺",
  C: "C类 其他",
};

const POP_LABELS: Record<string, string> = {
  very_high: "极高",
  high: "高",
  medium_high: "中高",
};

const DIFF_LABELS: Record<string, string> = {
  easy: "较易",
  medium: "中等",
  hard: "偏难",
};

export function classLabel(cls: string): string {
  return CLASS_LABELS[cls] ?? cls;
}

export function popLabel(level: string): string {
  return POP_LABELS[level] ?? level;
}

export function diffLabel(level: string): string {
  return DIFF_LABELS[level] ?? level;
}

export function subsidyPreview(exam: Exam): string {
  return exam.subsidySummary.split("；")[0];
}

export function feePreview(exam: Exam, max = 72): string {
  return exam.examFee.slice(0, max) + (exam.examFee.length > max ? "…" : "");
}

export function linkifyText(text: string): string {
  const parts = text.split(/(https?:\/\/[^\s，。；]+)/g);
  return parts
    .map((part) =>
      /^https?:\/\//.test(part)
        ? `<a href="${part}" target="_blank" rel="noopener noreferrer">${part}</a>`
        : part
    )
    .join("");
}

export function parseSourceRefs(refs: string): string[] {
  return refs
    .replace(/[\[\]]/g, "")
    .split(/[\s,]+/)
    .filter(Boolean);
}
