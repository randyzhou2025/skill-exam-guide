export interface SiteInfo {
  name: string;
  slogan: string;
  domain: string;
  city: string;
  updatedAt: string;
  policyVersion: string;
  examCount: number;
}

export interface SubsidyRow {
  class: string;
  l5: string;
  l4: string;
  l3: string;
  l2: string;
  l1: string;
  noLevel: string;
}

export type SkillLevel = "l5" | "l4" | "l3" | "l2" | "l1" | "noLevel";

export interface SubsidyStackLayer {
  name: string;
  amountFull: number;
  amountEmployed?: number;
  note: string;
}

export interface SubsidyDisplay {
  refLevel: SkillLevel;
  refLevelLabel: string;
  /** 为何卡片不以一级市补上限展示 */
  rationale: string;
  layers: SubsidyStackLayer[];
  totalFull: number;
  totalEmployed: number;
  cardNote: string;
}

export interface Exam {
  name: string;
  fullName: string;
  slug: string;
  scenario: string;
  subsidyClass: "A" | "B" | "C";
  subsidySummary: string;
  personalRegistration: string;
  personalAllowed: boolean;
  /** 各等级个人能否报名的差异说明（尤其二级/一级） */
  registrationByLevel?: string;
  /** 是否属于市总工会「十九个特定工种」高级工资助范围（2026） */
  unionTradeLevel3?: boolean;
  /** 卡片与详情页使用的补贴叠加说明（以常见报考等级为基准） */
  subsidyDisplay?: SubsidyDisplay;
  requirements: string;
  registration: string;
  examFee: string;
  popularity: string;
  popularityLevel: string;
  difficulty: string;
  difficultyLevel: string;
  sourceRefs: string;
}

export interface UnionSubsidyRow {
  level: string;
  amount: string;
}

export interface SubsidyLayers {
  intro: string;
  ratio: string;
  union: UnionSubsidyRow[];
  unionNote: string;
  district: string;
}

export interface Source {
  ref: string;
  title: string;
  url: string;
}

export interface SiteData {
  site: SiteInfo;
  keyConclusions: string[];
  subsidyTable: SubsidyRow[];
  subsidyLayers: SubsidyLayers;
  scenarios: { id: string; name: string; desc: string }[];
  feeTips: string[];
  exams: Exam[];
  excluded: { name: string; reason: string }[];
  sources: Source[];
}

export interface AuthUser {
  id: string;
  email: string;
  displayName: string | null;
  role: string;
  isAuthorized: boolean;
  createdAt: string;
  subscriptionExpiresOn: string | null;
}
