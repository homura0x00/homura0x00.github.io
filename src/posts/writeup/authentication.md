---
layout: ../layouts/MarkdownPostLayout.astro
title: 'Hacker: Authentication'
pubDate: 2026-02-20
description: 'PortSwigger课程：权限验证绕过机制'
author: 'homura'
tags: ["ctf", "hacker", "Burp Suite"]
status: "in-progress"
updatedAt: 2026-12-29
progress: 40
nextSteps:
  - 补全渗透流程
---

#### 案例

字典爆破、Two-factor

### 字典爆破

1. 无账号无密码
先使用账号字典暴力枚举，数据对比response的异常，例如http-status为302、response报文长度；
然后再使用密码字典进行暴力枚举。

2. 无密码
类似上述 `1. `中方式。

### Two-factor

1. 常用字典爆破无账号无密码的情况。

2. 审查应用业务逻辑，试探出弱API，例如商品类别的页面点击button按钮的业务，使用`Burp Suite`监听请求，查看报文可修改的绕过逻辑。

---

[待续，未写完...]
