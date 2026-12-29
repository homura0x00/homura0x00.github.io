---
layout: ../layouts/MarkdownPostLayout.astro
title: 'Git学习'
pubDate: 2022-03-01
description: '使用Git对项目源码的管理'
author: 'homura'
tags: ["blogging", "Git", "Version-Control", "DevOps"]
status: "in-progress"
updatedAt: 2026-12-29
progress: 60
nextSteps:
  - 补全常用命令和完善仓库分支管理流程
---

#### 常用命令

```bash
# 添加當前目錄下所有文件（不包含.gitignore 文件里的排除目錄/文件）
git add .

# 入庫登記
git commit -m "給這次文件改動的備注消息記錄"

# 推送到遠程倉庫
git push [远程仓库的名字] 【远程仓库的branch】

# 拉取最新源码和数据
## 1. 从远程仓库中下载新分支和数据
git fetch [要下载的远程仓库名]
## 2. 合并要更新的分支（本地当前的分支）
git merge [远程仓库分支]/[要合并的本地分支] # git merge origin/main

# 分支管理
git branch # 查看本地分支，以及当前所属分支
git branch 【要切換的分支】 # 如果不寫分支名則會列出基本分支
git merge 【branchname】    # 注：是當前分支合併merge的分支，然後再 git commit 合併成功
git branch -r # 查看远程分支

# 删除缓存、错误推送文件/目录
git rm --cached [文件路径]

```

#### 消息類別

- **feat：** feature，引入的新功能。(e.g. "feat: 添加web白名單過濾機制")
- **chore：** 构建过程、辅助工具或依赖库的变动（杂务）。（e.g. "chore: 初始化项目脚手架" 或 "chore: 升级 serde 依赖包"） 
- **docs：** 仅仅修改了文档、README。（例如："docs: 更新安装说明"）
- **style：** 不影响代码含义的格式变动（空格、格式化、缺少分号等，不是指前端 UI 样式）。（例如："style: 运行 cargo fmt 格式化代码"）
- **refactor：** 代码重构（既不是新增功能，也不是修复 Bug 的代码变动）。
- **test：** 增加测试代码或重构测试。


#### 恢復 & 回退
- **git checkout：** 切换分支或恢复文件到指定提交。
- **git reset：** 重置当前分支到指定提交（软重置、混合重置、硬重置）。
- **git revert：** 创建一个新的提交以撤销指定提交，不改变提交历史。
- **git reflog：** 查看历史操作记录，找回丢失的提交。

## 常见问题

##### 1. 未先同步远程仓库最新状态而提交个人修改后的源码。

方案1: 先拉取最新同步到本地再提交个人修改后的git内容。
```bash
# 1. 拉取远程分支同步到本地
git pull --rebase origin main
# 2. 再将个人修改后的git内容提交到远程分支
git push origin main

```

方案2: 普通`git pull`
该方案是基于本地修改的内容未与远程分支最新的内容状态起冲突（即远程有新的，本地就不能同时有新的）。
```bash
# 先同步到本地（假设是远程要修改的文件，本地未同时修改的情况）
git pull origin main

# 有冲突
```