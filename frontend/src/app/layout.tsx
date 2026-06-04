import type { Metadata } from "next";
import { AuthProvider } from "@/components/AuthProvider";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} · 上海职业技能补贴考试报名指南`,
    template: `%s · ${SITE_NAME}`,
  },
  description: "上海职业技能考试报名条件、考试费用、技能提升补贴金额和个人报名路径查询。",
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
