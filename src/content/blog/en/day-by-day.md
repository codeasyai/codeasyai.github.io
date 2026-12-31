---
title: "I Just Wanted to Repeat Fewer Tasks, So I Built a Daily Chrome Workspace"
description: "How a software engineer started with everyday browser work and built Day by Day."
locale: en
slug: day-by-day
category: CHROME EXTENSION
projectName: Day by Day
date: 2026-12-29
projectUrl: https://github.com/codeasyai/day-by-day
---

> **Give it a try**
>
> [Download the latest version of Day by Day →](https://github.com/codeasyai/day-by-day/releases)
>
> I prepared a ready-to-use demo. Install it, try it first, and then turn it into a daily workspace that fits the way you work.

## I kept opening the same web pages every day

I’m a software engineer, and I spend more than eight hours a day in front of a computer. Much of my work happens in the browser, or at least requires several web pages to be open.

Some things happen once a day. Others happen every few days. A few need to be repeated several times a day. None of them are especially complicated, yet they are easy to interrupt and easy to forget:

- Checking a system regularly
- Opening a project page
- Running a command
- Replying to a message in an IM tool using a fixed format

Of course, I could write these things down in a note-taking app. The problem was that when it was time to do them, I still had to find the note, copy the link, open the page, and type the command.

The information was recorded, but the action itself had not really become simpler.

So I started building Day by Day.

> **The original goal was just one sentence:**
>
> Remind me what I need to do when the time comes, and let me open the related web pages with one click.

The first version of Day by Day was a recurring task manager. I could set tasks to repeat daily, weekly, or on another schedule. It would remind me at the right time and keep the pages needed to complete each task close at hand.

That was all it needed to do.

---

## From “remind me what to do” to “help me get ready”

After using it for a while, I found myself wanting to put more and more things into it.

Alongside recurring tasks, there were many routine, mechanical actions. Open a particular page. Run a command. Copy a formatted message and send it through an IM tool. Each action was small, but they appeared again and again.

They were not important enough to justify opening a complex automation platform, but they were worth organizing.

That was how Day by Day gradually became a place to:

> **Put the things I do often, tend to forget, and do not want to prepare from scratch every time.**

Now I put repetitive, mechanical steps that interrupt my thinking into this browser extension. It does not try to do everything for me. Instead, it keeps the next web page, command, and piece of text together, so I have fewer things to search for and copy.

These features were not designed first and then matched to imagined use cases. The opposite happened. Most of them grew out of very small, very specific needs from my work.

## A small feature that saves time every day

Web links can be configured to open in an incognito window.

The origin of this feature is simple. During development and testing, we often need to open many incognito windows. The old process was:

1. Press Ctrl+Shift+N
2. Type the URL
3. Repeat the steps above

After doing that a few times, it became tedious.

Now I can configure a web page to open directly in an incognito window. I can also choose how it should behave:

- **Always open a new tab**
- **Skip opening it when the matching tab already exists**

This is a very small design choice, but it solves a problem that comes up often during development and testing.

Day by Day has quite a few details like this. They are not built around grand concepts. Each one grew out of a specific work situation.

---

## Why it belongs in the Chrome sidebar

My work already happens in the browser.

If a tool makes me leave the current page, switch to another app, and then return to what I was doing, it adds another burden. That is why I put Day by Day in the Chrome sidebar.

This means:

- The current page and the workspace can stay side by side
- I can check tasks without leaving my work context
- I do not have to search through notes to open a link
- I can quickly add something when an idea comes to mind

Over time, this small tool became a little workspace for my daily work.

Its features are not complicated, but they fit the way I work. When I open my browser, the sidebar often contains the things I need to handle that day and the entry points I need to handle them.

## Why there is no database or server

Since the tool was built to simplify my own work, I did not add a database or server.

Day by Day stores data in the browser’s local storage. It requires no login and does not depend on a remote service. When I need a backup, I can export the content to a file. If I move to another computer or need to share it with a colleague, I can import that file.

It is a simple choice, and it is enough for this purpose:

| Choice | Benefit |
| --- | --- |
| Browser local storage | No account or server required |
| File export and import | Easy backup, migration, and sharing |
| Local-first design | Clear data boundaries and offline use |
| Simple architecture | Easier maintenance and continuous improvement |

My colleagues and I have many similar tasks, so the tasks, pages, and workflows I collected may also be useful to them.

In the past, we shared extension packages through IM or cloud drives. Now we can export workspace content to a file, put it in a Git repository, and let team members import and maintain the parts they need.

---

## From a personal tool to software I can share

When I decided to share this small tool with more people, I realized that releasing proper software involves much more than writing the code:

- Scanning for and fixing security issues
- Supporting multiple languages
- Creating a repeatable build process
- Making releases stable
- Making it easy for people to get the latest version

I have ChatGPT to thank for a lot of this process.

It helped me improve the software, including scanning for and fixing security issues and adding internationalization. More importantly, it helped me connect the entire workflow from code changes and checks to builds and releases. Its integration with GitHub was smooth as well, giving this tool that originally ran only on my computer a delivery process that feels much closer to a proper product.

You no longer need to pass an extension package through IM or a cloud drive as my colleagues and I used to do.

> **Go directly to the GitHub Release page and download the latest version.**
>
> [Open the Day by Day Release page →](https://github.com/codeasyai/day-by-day/releases)

After installing it, you can try the demo first and then adjust the content to match the way you work.

## AI makes it easier to start, and makes refinement more important

With AI as powerful as it is today, anyone can quickly build a small piece of software like this. The cost of turning an idea into a working program is much lower than it used to be.

But software becomes genuinely useful through the less visible refinement that comes afterward.

Why support incognito windows?

Should an existing tab be reused instead of opening another one?

Where should the data live?

How can colleagues share the workspace easily?

These questions are all small, but answering them requires someone to encounter them in real work, write them down, and improve the product one step at a time.

Day by Day is not a complicated piece of software. It is simply the result of organizing the small frustrations that kept appearing in my daily work, one by one, until they formed a small workspace.

---

## If you have a small problem that keeps coming back

If Day by Day fits what you need, you are welcome to use it.

If one part does not quite fit the way you work, you are welcome to open an issue. If your situation is very different, you can also follow the same idea and build a small piece of software that truly fits your own needs.

> The cost of producing software has become very low.
>
> For a small group of people, or even one person, building personalized software is no longer an obstacle.
>
> If we treat AI-assisted software development as an efficient, low-cost way to build, perhaps we can all create tools for ourselves and the small teams around us that make life more interesting and work a little easier.
