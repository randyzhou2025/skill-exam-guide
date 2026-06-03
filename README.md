# 技能考（SkillExamGuide）

上海职业技能补贴考试信息站 · [需求方案](docs/需求方案.md)

## 结构

```
frontend/     Next.js 生产站点（/、/sh、/login …）
prototypes/   Phase 0 静态 HTML 原型
docker/       Docker Compose + nginx 参考
docs/         需求与决策文档
```

## 本地开发

```bash
# 1. 启动 ExamMaster API（同级目录 ExamMaster）
cd ../ExamMaster/server && npm run dev

# 2. 技能考 frontend
cd frontend && npm install && npm run dev
```

打开 http://localhost:3000

## 生产部署

见 [frontend/README.md](frontend/README.md) 与 [docker/nginx-baota.example.conf](docker/nginx-baota.example.conf)。

部署顺序：`exam_api` → `jinengkao_frontend` + `exam_frontend` → 宝塔 nginx 切换。

## ExamMaster 联动

Phase 1 需在 **ExamMaster** 同批部署：

- `server/`：`jk-exam-*` 统计白名单 + Admin 活动页分组
- `src/`：`/admin` 根路径 Admin SPA、`/examprep` 登录跳转至 `/login`
