import Link from "next/link";

export function ToolsSection() {
  return (
    <section>
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">备考 · 工具</span>
          <h2 className="section-title">刷题备考与补贴估算，一站入口</h2>
          <p className="section-desc">先用计算器估算能拿多少补贴，再决定是否报名备考。</p>
        </div>
        <div className="grid grid-2">
          <Link className="card tool-card is-paid" href="/examprep/">
            <span className="tool-tag">需订阅</span>
            <span className="tool-icon" aria-hidden>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </span>
            <h3>ExamMaster · 人工智能训练师</h3>
            <p>理论刷题、顺序练、模考、错题本、实操填空，一套搞定上岗考。</p>
            <span className="tool-cta">开始刷题 →</span>
          </Link>
          <Link className="card tool-card is-free" href="/sh/tools/subsidy-calculator">
            <span className="tool-tag">免费</span>
            <span className="tool-icon" aria-hidden>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="2" width="16" height="20" rx="2" />
                <line x1="8" y1="6" x2="16" y2="6" />
                <line x1="8" y1="10" x2="10" y2="10" />
                <line x1="14" y1="10" x2="16" y2="10" />
                <line x1="8" y1="14" x2="10" y2="14" />
                <line x1="14" y1="14" x2="16" y2="14" />
                <line x1="8" y1="18" x2="10" y2="18" />
              </svg>
            </span>
            <h3>补贴计算器</h3>
            <p>选工种与等级，估算考后可申领的补贴金额（含在职 80%）。</p>
            <span className="tool-cta">立即估算 →</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
