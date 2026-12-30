---
title: "在 Chrome 侧边栏构建日常工作台"
description: "以 Day by Day 为例，聊聊轻量工具的本地存储、提醒调度、双语界面与开源发布。"
locale: zh
slug: day-by-day
category: CHROME EXTENSION
projectName: Day by Day
date: 2026-12-29
projectUrl: https://github.com/codeasyai/day-by-day
---

## 为什么选择浏览器侧边栏？

当任务、链接、命令和临时便签分散在多个工具中，切换本身就会产生额外成本。Day by Day 使用 Chrome 侧边栏集中呈现这些信息，让日常工作台与正在浏览的网页保持并行。

## 本地优先的数据设计

项目使用 Chrome 扩展的本地存储保存工作区内容，不要求用户登录，也不依赖远程服务。用户可以主动导出 JSON 备份，并在需要时导入。这样的设计减少服务端依赖，也让数据管理更透明。

## 提醒与多语言

周期任务支持每天、每周以及多个提醒时间。扩展通过浏览器的 alarms 调度提醒，通过 notifications 呈现通知。界面启动时检测浏览器语言，中文环境使用简体中文，其他语言使用英文。

## 把开源项目交付成产品

通过 GitHub Actions 验证源码、构建扩展并发布 ZIP 安装包，可以让版本发布流程更可重复。下载、解压后，在 Chrome 扩展管理页面启用开发者模式并加载已解压的扩展即可体验。
