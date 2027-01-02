---
layout: ../layouts/MarkdownPostLayout.astro
title: 'MySQL-v9.7 LTS 学习笔记'
slug: 'learning-linux'
pubDate: 2026-08-27
description: '实战项目中MySQL-v9.7版本的应用'
author: 'homura'
tags: ["blogging", "MySQL"]
status: "in-progress"
updatedAt: 2027-01-02
progress: 20
nextSteps:
  - 补全笔记
---

#### 环境

- MySQL: v9.7 LTS
- Docker: OrbStack
- 项目: Web蜜罐

**OrbStack配置命令**

```bash
# 创建并运行容器
docker run -d \
  --name mysql-9.7 \
  -e MYSQL_ROOT_PASSWORD=your-password \
  -p 3306:3306 \
  -v mysql_data:/var/lib/mysql \
  mysql:9.7
  
# 容器停止运行
docker stop mysql-9.7
# 容器启动
docker start mysql-9.7

# 进入容器内部
docker exec -it mysql-9.7 mysql -uroot -p
# > your-db-password
```


