---
layout: ../layouts/MarkdownPostLayout.astro
title: 'File Upload'
pubDate: 2026-02-20
description: 'PortSwigger课程：恶意脚本上传'
author: 'homura'
tags: ["ctf", "hacker", "File-Upload"]
status: "in-progress"
updatedAt: 2026-12-29
progress: 20
nextSteps:
  - 补全课程学习笔记 && 使用该方式的意义
---


### 漏洞指南

**File-upload** 指业务程序为对恶意文件做校验而将其放到服务器本地中，通常为 **图片** 类型的API接口；并且通过其相关的API二次访问，使其远在服务器的脚本文件执行。 

#### 漏洞类别

- 未设防（未对文件类别做限制）
- 简单协议类型限制

### 一、未作文件类型限制

...
