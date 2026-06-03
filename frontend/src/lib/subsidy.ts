import { LEVEL_OPTIONS, NO_LEVEL_SLUGS, siteData } from "@/lib/data";
import type { Exam, SkillLevel, SubsidyDisplay } from "@/lib/types";

export function getSubsidyAmount(exam: Exam, level: SkillLevel): number {
  const row = siteData.subsidyTable.find((r) => r.class.startsWith(`${exam.subsidyClass}类`));
  if (!row) return 0;
  const key = NO_LEVEL_SLUGS.has(exam.slug) ? "noLevel" : level;
  return parseInt(row[key], 10) || 0;
}

export function classDescription(cls: string): string {
  const row = siteData.subsidyTable.find((r) => r.class.startsWith(`${cls}类`));
  return row?.class ?? `${cls}类`;
}

const LEVEL_KEYS: SkillLevel[] = ["noLevel", "l5", "l4", "l3", "l2", "l1"];

/** 市级补贴目录中的理论最高档（不含工会/区级叠加） */
export function getMunicipalMax(exam: Exam): number {
  const row = siteData.subsidyTable.find((r) => r.class.startsWith(`${exam.subsidyClass}类`));
  if (!row) return 0;
  if (NO_LEVEL_SLUGS.has(exam.slug)) return parseInt(row.noLevel, 10) || 0;
  return LEVEL_KEYS.reduce((max, key) => {
    const v = parseInt(row[key], 10) || 0;
    return v > max ? v : max;
  }, 0);
}

function defaultRefLevel(exam: Exam): SkillLevel {
  return NO_LEVEL_SLUGS.has(exam.slug) ? "noLevel" : "l3";
}

function levelLabel(level: SkillLevel): string {
  if (level === "noLevel") return "不分等级";
  return LEVEL_OPTIONS.find((o) => o.key === level)?.label ?? level;
}

/** 无自定义 subsidyDisplay 时，按常见报考等级（默认三级）构建市补说明 */
function buildDefaultDisplay(exam: Exam): SubsidyDisplay {
  const refLevel = defaultRefLevel(exam);
  const municipalFull = getSubsidyAmount(exam, refLevel);
  const municipalEmployed = Math.round(municipalFull * 0.8);
  const layers: SubsidyDisplay["layers"] = [
    {
      name: "市级技能提升补贴",
      amountFull: municipalFull,
      amountEmployed: municipalEmployed,
      note: `${classDescription(exam.subsidyClass)}；在职从业人员按 80%，灵活就业/登记失业等按 100%（沪人社规〔2025〕7 号）`,
    },
  ];
  if (exam.unionTradeLevel3 && refLevel === "l3") {
    layers.push({
      name: "市总工会职工技能等级晋升资助",
      amountFull: 800,
      note: "属 2026 年度十九个特定工种高级工范围；须本市工会会员，随申办申请；与人社市补叠加",
    });
  }
  const totalFull = layers.reduce((s, l) => s + l.amountFull, 0);
  const totalEmployed = layers.reduce(
    (s, l) => s + (l.amountEmployed ?? l.amountFull),
    0
  );
  return {
    refLevel,
    refLevelLabel: levelLabel(refLevel),
    rationale:
      refLevel === "noLevel"
        ? "本项目按不分等级证书计补。"
        : "卡片以三级（高级工）等常见报考等级为基准；更高等级市补虽更高，但门槛与报名方式不同，详见详情页。",
    layers,
    totalFull,
    totalEmployed,
    cardNote:
      layers.length > 1
        ? `${levelLabel(refLevel)} · 市补+工会可叠加`
        : `${levelLabel(refLevel)} · 市级补贴`,
  };
}

/** 卡片与详情使用的补贴叠加说明 */
export function getSubsidyDisplay(exam: Exam): SubsidyDisplay {
  return exam.subsidyDisplay ?? buildDefaultDisplay(exam);
}

/** 首页卡片排序与展示用的「最高可领」总额 */
export function getCardSubsidyTotal(exam: Exam): number {
  return getSubsidyDisplay(exam).totalFull;
}

export function getOverallMaxSubsidy(): number {
  return siteData.exams.reduce((max, exam) => {
    const v = getCardSubsidyTotal(exam);
    return v > max ? v : max;
  }, 0);
}

export interface SubsidyBreakdown {
  classDesc: string;
  noLevel: boolean;
  rows: { label: string; amount: number; personalAllowed?: boolean }[];
  refLevel: SkillLevel;
  refLevelLabel: string;
}

/** 市级补贴各等级对照表（详情页用） */
export function getSubsidyBreakdown(exam: Exam): SubsidyBreakdown {
  const row = siteData.subsidyTable.find((r) => r.class.startsWith(`${exam.subsidyClass}类`));
  const classDesc = row?.class ?? `${exam.subsidyClass}类`;
  const display = getSubsidyDisplay(exam);
  const shortLevelLabel = levelLabel(display.refLevel);
  if (!row) {
    return {
      classDesc,
      noLevel: false,
      rows: [],
      refLevel: display.refLevel,
      refLevelLabel: shortLevelLabel,
    };
  }
  if (NO_LEVEL_SLUGS.has(exam.slug)) {
    const amount = parseInt(row.noLevel, 10) || 0;
    return {
      classDesc,
      noLevel: true,
      rows: [{ label: "不分等级", amount }],
      refLevel: "noLevel",
      refLevelLabel: "不分等级",
    };
  }
  const personalByLevel = parsePersonalLevels(exam.registrationByLevel);
  const rows = LEVEL_OPTIONS.map((o) => ({
    label: o.label,
    amount: parseInt(row[o.key], 10) || 0,
    personalAllowed: personalByLevel[o.key],
  })).filter((r) => r.amount > 0);
  return {
    classDesc,
    noLevel: false,
    rows,
    refLevel: display.refLevel,
    refLevelLabel: shortLevelLabel,
  };
}

/** 从 registrationByLevel 文案推断各等级是否个人可报 */
function parsePersonalLevels(text?: string): Partial<Record<SkillLevel, boolean>> {
  if (!text) return {};
  const out: Partial<Record<SkillLevel, boolean>> = {};
  const l5Ok = /五级.*个人|个人.*五级|五级.*可个人/.test(text);
  const l4Ok = /四级.*个人|个人.*四级|四级.*可个人|五级.*四级.*三级.*个人/.test(text);
  const l3Ok = /三级.*个人|个人.*三级|五级.*四级.*三级.*个人/.test(text);
  const l2No = /二级.*(?:单位|团体|机构|很难|无法|不能.*个人)|个人.*(?:很难|无法).*二级/.test(text);
  const l1No = /一级.*(?:单位|团体|机构|很难|无法|不能.*个人)|个人.*(?:很难|无法).*一级/.test(text);
  if (l5Ok || l4Ok || l3Ok) {
    if (l5Ok) out.l5 = true;
    if (l4Ok) out.l4 = true;
    if (l3Ok) out.l3 = true;
  }
  if (l2No) out.l2 = false;
  if (l1No) out.l1 = false;
  return out;
}
