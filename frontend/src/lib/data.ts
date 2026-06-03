import raw from "@/data/site-data.json";
import type { Exam, SiteData } from "@/lib/types";

export const siteData = raw as SiteData;

export function getExamBySlug(slug: string): Exam | undefined {
  return siteData.exams.find((e) => e.slug === slug);
}

export function getAllExamSlugs(): string[] {
  return siteData.exams.map((e) => e.slug);
}

export const NO_LEVEL_SLUGS = new Set(["special-operation"]);

export const LEVEL_OPTIONS: { key: import("@/lib/types").SkillLevel; label: string }[] = [
  { key: "l5", label: "五级" },
  { key: "l4", label: "四级" },
  { key: "l3", label: "三级" },
  { key: "l2", label: "二级" },
  { key: "l1", label: "一级" },
];
