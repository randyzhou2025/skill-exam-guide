# 技能考 — 静态 HTML 原型

> 完整需求见 **[docs/需求方案.md](../docs/需求方案.md)**（v3）

品牌：**技能考** · Slogan：把技能考试的路径、费用、补贴一次看清楚  
域名：**jinengkao.com/sh**  
数据：`上海热门职业技能补贴项目_报名主体费用核验_2026版.docx`（9 项）

## 本地预览

```bash
cd prototypes
python3 -m http.server 8080
```

浏览器打开：

- 指南型首页：http://localhost:8080/guide/index.html
- **混合型首页**：http://localhost:8080/hybrid/index.html
- 目录型首页：http://localhost:8080/directory/index.html
- 政策速查：http://localhost:8080/shared/policy.html
- 详情示例：http://localhost:8080/guide/detail.html?slug=fire-operator

## 文件结构

```
prototypes/
├── guide/index.html      # 指南型
├── hybrid/index.html     # 混合型（Hero+结论+场景+搜索筛选）
├── directory/index.html  # 目录型
├── shared/
│   ├── data.js           # 9 项 + 出处索引
│   ├── styles.css
│   ├── app.js
│   └── policy.html
└── README.md
```

两版 UI 可顶部导航互相切换。定稿后再迁移至 `frontend/` + Docker 部署。
