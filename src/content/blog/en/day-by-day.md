---
title: "Building an everyday workspace in the Chrome sidebar"
description: "Lessons from Day by Day: local storage, reminder scheduling, bilingual interfaces, and open-source releases."
locale: en
slug: day-by-day
category: CHROME EXTENSION
projectName: Day by Day
date: 2026-12-29
projectUrl: https://github.com/codeasyai/day-by-day
---

## Why the browser sidebar?

Tasks, links, commands, and temporary notes are often scattered across separate tools. Switching between them creates friction. Day by Day brings these pieces into the Chrome sidebar, keeping the workspace available alongside the current web page.

## A local-first data design

The project uses Chrome extension local storage for workspace data. It requires no account or remote service. Users can explicitly export a JSON backup and import it when needed, reducing server dependencies and making data management more transparent.

## Reminders and localization

Recurring tasks support daily and weekly schedules with multiple reminder times. The extension schedules reminders using browser alarms and displays notifications. At startup it checks the browser language locally, selecting Simplified Chinese for Chinese environments and English otherwise.

## Shipping an open-source product

GitHub Actions validates the source, builds the extension, and publishes a ZIP package, making the release workflow repeatable. To try the extension, download and unzip the release, enable developer mode in Chrome’s extensions page, and load the unpacked folder.
