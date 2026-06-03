import Link from "next/link";
import { siteData } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <b>{siteData.site.name}</b>
            <p>{siteData.site.slogan}</p>
          </div>
          <nav className="footer-links">
            <Link href="/sh">上海站首页</Link>
            <Link href="/sh/policy">政策与出处</Link>
            <Link href="/sh/tools/subsidy-calculator">补贴计算器</Link>
            <Link href="/examprep/">备考工具</Link>
          </nav>
        </div>
        <p className="footer-disclaimer">
          独立信息站，非上海市人力资源和社会保障局官方网站。内容仅供查阅参考，不构成官方承诺；报名及补贴以主管部门最新政策为准。
        </p>
        <p className="footer-copy">
          © 2026 {siteData.site.name} · 数据口径：上海2026职业技能提升补贴目录
        </p>
      </div>
    </footer>
  );
}
