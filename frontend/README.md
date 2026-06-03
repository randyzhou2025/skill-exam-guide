# 技能考 frontend

```bash
cd frontend
npm install
npm run dev
```

开发服务器默认 `http://localhost:3000`。`/api` 会反代到 `http://127.0.0.1:4000`（需本地运行 ExamMaster `exam_api`）。

## 生产构建

```bash
cd frontend
npm run build
npm run start
```

## Docker

```bash
docker compose -f docker/docker-compose.yml up -d --build
```

## 页面路由

| 路径 | 说明 |
|------|------|
| `/` | Landing |
| `/sh` | 上海站首页 |
| `/sh/exams/[slug]` | 考试详情 |
| `/sh/policy` | 政策速查 |
| `/sh/tools/subsidy-calculator` | 补贴计算器 |
| `/login` `/register` | 统一账号 |

ExamMaster 侧需同步部署：`exam_api`（jk-exam 统计白名单）、`exam_frontend`（`/examprep` + `/admin`）。
