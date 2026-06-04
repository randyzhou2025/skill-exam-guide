import type { Metadata } from "next";
import type { Exam } from "@/lib/types";
import { siteData } from "@/lib/data";
import { getSubsidyDisplay } from "@/lib/subsidy";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://jinengkao.cn").replace(
  /\/$/,
  ""
);

export const SITE_NAME = siteData.site.name;

export function absoluteUrl(path: string): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${cleanPath}`;
}

export function pageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: noIndex ? undefined : { canonical: url },
    openGraph: {
      title: `${title} · ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      locale: "zh_CN",
      type: "website",
    },
    twitter: {
      card: "summary",
      title: `${title} · ${SITE_NAME}`,
      description,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
        },
  };
}

export function examTitle(exam: Exam): string {
  return `${exam.name}报名条件、费用和补贴`;
}

export function examDescription(exam: Exam): string {
  const display = getSubsidyDisplay(exam);
  const money = display.totalFull > 0 ? `，${display.refLevelLabel}参考补贴¥${display.totalFull}` : "";
  const personal = exam.personalAllowed ? "个人报名路径" : "机构/单位申报路径";
  return `上海${exam.fullName}${money}。整理2026报名条件、考试费用、${personal}和资料来源。`;
}
