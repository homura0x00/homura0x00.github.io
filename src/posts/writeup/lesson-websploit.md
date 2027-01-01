---
layout: ../layouts/MarkdownPostLayout.astro
title: 'Websploit课程: 环境安装与配置'
pubDate: 2026-12-30
description: '渗透测试公开课：Websploit框架学习'
author: 'homura'
tags: ["ctf", "hacker", "File-Upload"]
status: "in-progress"
updatedAt: 2026-12-30
progress: 20
nextSteps:
  - 补全虚拟机下的Kali linux环境配置
---

#### 环境配置

- 虚拟机：VirtualBox / VMware fusion
- OS：Kali Linux / Parrot-Security OS

日常操作命令
```bash
# 启动 websploit
websploit
# wsf >

# 查看所有可用的模块（学习的课程）
show modules

# 进入
use <module-name>
# 查看当前模块的所需配置的参数（如目标IP、url）
show options
# 设置当前模块的具体的参数值(e.g. wsf:Dir_Scanner > set TARGET http://192.168.1.10)
set <key> <value>
# 运行
run
# 退出当前模块
back

# 退出
exit

```
