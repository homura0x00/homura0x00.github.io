---
title: "Vercel：项目CI/CD流程"
description: "探讨Github的项目推送至Vercel的自动化运维流程"
pubDate: 2026-10-16
author: "homura"
tags: ["CICD", "Vercel"]
status: "in-progress"
updatedAt: 2026-12-20
progress: 60
nextSteps:
  - 补完环境变量与预览部署配置
  - 加一张 Git → Vercel 的部署流程图
---

## 环境准备

1. Git-fork && GitHub-fork

- dev
- prod

2. Vercel 配置

[your-project] -> Settings -> Environments -> `Branch Tracking` Card，`Branch is` [你的分支，默认main]
