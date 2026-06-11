function getExamBySlug(slug){return SITE_DATA.exams.find(e=>e.slug===slug)}
function classBadge(cls){const m={A:'badge-a',B:'badge-b',C:'badge-c'},l={A:'A类 重点支持',B:'B类 急需紧缺',C:'C类 其他'};return `<span class="badge ${m[cls]||'badge-neutral'}">${l[cls]||cls}</span>`}
function personalBadge(allowed){return allowed?`<span class="badge badge-yes">个人可报</span>`:`<span class="badge badge-no">需机构代报</span>`}
function popLabel(level){return{very_high:'极高',high:'高',medium_high:'中高'}[level]||level}
function diffLabel(level){return{easy:'较易',medium:'中等',hard:'偏难'}[level]||level}
function linkify(text){return text.replace(/(https?:\/\/[^\s，。；]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>')}
function renderExamCard(exam,detailPath){
  const path=`${detailPath}?slug=${exam.slug}`;
  const sub=exam.subsidySummary.split('；')[0];
  const fee=exam.examFee.slice(0,72)+(exam.examFee.length>72?'…':'');
  return `<a class="card exam-card" href="${path}" style="text-decoration:none;color:inherit"><div class="badges">${classBadge(exam.subsidyClass)}${personalBadge(exam.personalAllowed)}<span class="badge badge-neutral">${popLabel(exam.popularityLevel)}</span></div><h3>${exam.name}</h3><p class="meta">补贴：${sub}</p><div class="fee-line">认定/考试费：${fee}</div><span style="color:var(--primary);font-size:.85rem;margin-top:4px">查看详情 →</span></a>`}
function renderDetailPage(){
  const slug=new URLSearchParams(window.location.search).get('slug');
  const exam=getExamBySlug(slug); const root=document.getElementById('detail-root');
  if(!exam||!root){if(root)root.innerHTML='<p>未找到该项目。<a href="index.html">返回首页</a></p>';return}
  document.title=`${exam.name} - ${SITE_DATA.site.name}`;
  const refs=Array.from(exam.sourceRefs.matchAll(/\[(\d+)\]/g), (match) => match[1]);
  const sourceLinks=refs.map(r=>{const s=SITE_DATA.sources.find(x=>x.ref===r);return s?`<li><a href="${s.url}" target="_blank" rel="noopener">[${r}] ${s.title}</a></li>`:''}).join('');
  root.innerHTML=`<div class="detail-hero"><div class="badges">${classBadge(exam.subsidyClass)}${personalBadge(exam.personalAllowed)}<span class="badge badge-neutral">热门 ${popLabel(exam.popularityLevel)}</span><span class="badge badge-neutral">难度 ${diffLabel(exam.difficultyLevel)}</span></div><h1>${exam.fullName}</h1><p style="color:var(--muted)">${exam.personalRegistration}</p></div><div class="detail-grid"><div><div class="info-block"><h2>技能提升补贴（考后申领）</h2><p>${exam.subsidySummary}</p><div class="highlight-box">在职人员通常按标准金额的 80% 发放；获证后 12 个月内通过随申办申请。补贴≠报名费。</div></div><div class="info-block"><h2>官方认定 / 考试费（报名时）</h2><p>${linkify(exam.examFee)}</p></div><div class="info-block"><h2>报名条件</h2><p>${exam.requirements}</p></div><div class="info-block"><h2>如何报名</h2><p>${linkify(exam.registration)}</p></div><div class="info-block"><h2>热门程度与难度</h2><p><strong>热度：</strong>${exam.popularity}</p><p style="margin-top:8px"><strong>难度：</strong>${exam.difficulty}</p></div><div class="info-block"><h2>官方出处</h2><ul>${sourceLinks}</ul></div></div><aside><div class="info-block side-card"><h2>快速摘要</h2><ul><li><strong>补贴分类：</strong>${exam.subsidyClass} 类</li><li><strong>个人报名：</strong>${exam.personalAllowed?'可以':'需机构'}</li><li><strong>政策版本：</strong>${SITE_DATA.site.policyVersion}</li><li><strong>核实日期：</strong>${SITE_DATA.site.updatedAt}</li></ul><a class="btn btn-outline" href="index.html" style="width:100%;justify-content:center;margin-top:12px">← 返回列表</a></div></aside></div>`}
function initSimpleExamList(containerId, detailPath) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = SITE_DATA.exams.map((e) => renderExamCard(e, detailPath)).join('');
}

function initDirectoryFilters(containerId,detailPath){
  const container=document.getElementById(containerId); if(!container)return;
  const searchEl=document.getElementById('search-input'),classEl=document.getElementById('filter-class'),personalEl=document.getElementById('filter-personal'),countEl=document.getElementById('result-count');
  function render(){
    const q=(searchEl?.value||'').toLowerCase(),cls=classEl?.value||'',personal=personalEl?.value||'';
    let list=SITE_DATA.exams;
    if(q)list=list.filter(e=>(e.name+e.fullName+e.subsidySummary).toLowerCase().includes(q));
    if(cls)list=list.filter(e=>e.subsidyClass===cls);
    if(personal==='yes')list=list.filter(e=>e.personalAllowed);
    if(personal==='no')list=list.filter(e=>!e.personalAllowed);
    if(countEl)countEl.textContent=`共 ${list.length} 个项目`;
    container.innerHTML=list.map(e=>renderExamCard(e,detailPath)).join('');
  }
  [searchEl,classEl,personalEl].forEach(el=>el&&el.addEventListener('input',render));
  render();
}

let scenarioFilter = '';

function initHybridPage(containerId, detailPath) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const searchEl = document.getElementById('search-input');
  const classEl = document.getElementById('filter-class');
  const personalEl = document.getElementById('filter-personal');
  const countEl = document.getElementById('result-count');
  const chipsEl = document.getElementById('scenario-chips');

  function render() {
    const q = (searchEl?.value || '').toLowerCase();
    const cls = classEl?.value || '';
    const personal = personalEl?.value || '';
    let list = SITE_DATA.exams;
    if (scenarioFilter) list = list.filter((e) => e.scenario === scenarioFilter);
    if (q) list = list.filter((e) => (e.name + e.fullName + e.subsidySummary).toLowerCase().includes(q));
    if (cls) list = list.filter((e) => e.subsidyClass === cls);
    if (personal === 'yes') list = list.filter((e) => e.personalAllowed);
    if (personal === 'no') list = list.filter((e) => !e.personalAllowed);
    if (countEl) {
      const label = scenarioFilter
        ? SITE_DATA.scenarios.find((s) => s.id === scenarioFilter)?.name || ''
        : '全部';
      countEl.textContent = `${label} · 共 ${list.length} 个项目`;
    }
    container.innerHTML = list.length
      ? list.map((e) => renderExamCard(e, detailPath)).join('')
      : '<p style="color:var(--muted);padding:24px 0">没有匹配的项目，试试调整筛选条件。</p>';
  }

  if (chipsEl) {
    const allChip = '<button type="button" class="chip active" data-scenario="">全部场景</button>';
    const scenarioChips = SITE_DATA.scenarios.map(
      (s) => `<button type="button" class="chip" data-scenario="${s.id}">${s.name}</button>`
    ).join('');
    chipsEl.innerHTML = allChip + scenarioChips;
    chipsEl.addEventListener('click', (ev) => {
      const btn = ev.target.closest('.chip');
      if (!btn) return;
      chipsEl.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      scenarioFilter = btn.dataset.scenario || '';
      render();
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  [searchEl, classEl, personalEl].forEach((el) => el && el.addEventListener('input', render));
  render();
}
