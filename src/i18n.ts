export type Locale = "zh" | "en";
export const copy = {
  "zh": {
    "lang": "zh-CN",
    "prefix": "",
    "other": "EN",
    "other_url": "/en/",
    "nav": [
      "关于",
      "开源项目",
      "技术博客",
      "作品",
      "微信公众号"
    ],
    "intro": "你好，我是 Codeasy AI。",
    "sub": "在 AI、软件开发与效率工具之间探索。把想法变成可用的产品，把实践沉淀为开源代码与技术笔记。",
    "primary": "探索开源项目",
    "secondary": "阅读技术博客",
    "about_title": "关于 Codeasy AI",
    "about": "这里是 Codeasy AI 的个人技术空间，聚焦实用的软件、AI 辅助开发与开发者效率。用项目记录探索，用文字分享经验。",
    "topics": [
      "AI 与软件工程",
      "开发者工具",
      "开源与自动化"
    ],
    "project_title": "开源项目",
    "project_desc": "轻量级 Chrome 浏览器工作台。将周期任务、常用链接、命令收藏和便签集中在侧边栏，让日常工作更从容。",
    "repo": "查看源码",
    "release": "下载发行版",
    "features": [
      "周期任务",
      "常用链接",
      "命令收藏",
      "便签"
    ],
    "preview": "产品功能示意",
    "blog_title": "技术博客",
    "blog_sub": "来自真实项目的技术实践与开发笔记。",
    "read": "阅读文章",
    "work_title": "作品展示",
    "work_desc": "从源码到可使用的浏览器扩展。",
    "work_name": "Day by Day · Chrome 插件",
    "work_text": "从 GitHub Releases 获取最新打包版本，按说明安装，无需注册账号。",
    "work_link": "查看发行版",
    "wechat_title": "微信公众号",
    "wechat_desc": "关注未来的技术分享、开发笔记与项目进展。",
    "wechat_status": "公众号名称及二维码待补充。",
    "footer": "技术探索 · 开源实践 · 持续分享",
    "back": "返回首页",
    "article_kicker": "项目笔记",
    "source": "查看项目文档",
    "headlineLines": [
      "让技术，",
      "创造更多可能"
    ]
  },
  "en": {
    "lang": "en",
    "prefix": "/en",
    "other": "中文",
    "other_url": "/",
    "nav": [
      "About",
      "Projects",
      "Blog",
      "Work",
      "WeChat"
    ],
    "intro": "Hi, I’m Codeasy AI.",
    "sub": "Exploring AI, software development, and productivity. Turning ideas into useful products and sharing what I learn through open source and technical notes.",
    "primary": "Explore projects",
    "secondary": "Read the blog",
    "about_title": "About Codeasy AI",
    "about": "A personal technology space centered on useful software, AI-assisted development, and developer productivity. A place to learn by building and share through writing.",
    "topics": [
      "AI & software engineering",
      "Developer tools",
      "Open source & automation"
    ],
    "project_title": "Open source",
    "project_desc": "A lightweight Chrome workspace that keeps recurring tasks, quick links, saved commands, and notes together in the browser sidebar.",
    "repo": "View source",
    "release": "Get the release",
    "features": [
      "Recurring tasks",
      "Quick links",
      "Saved commands",
      "Notes"
    ],
    "preview": "Product feature illustration",
    "blog_title": "Technical blog",
    "blog_sub": "Practical engineering notes from real projects.",
    "read": "Read article",
    "work_title": "Selected work",
    "work_desc": "From source code to usable browser extensions.",
    "work_name": "Day by Day · Chrome extension",
    "work_text": "Get the latest packaged version from GitHub Releases and follow the installation instructions. No account required.",
    "work_link": "View releases",
    "wechat_title": "WeChat",
    "wechat_desc": "Follow future technical writing, development notes, and project updates.",
    "wechat_status": "Official account details and QR code coming soon.",
    "footer": "Explore technology · Build in the open · Share knowledge",
    "back": "Back to home",
    "article_kicker": "Project notes",
    "source": "Read project documentation",
    "headlineLines": [
      "Building more",
      "with technology"
    ]
  }
} as const;
export const sections = ["about", "projects", "blog", "work", "wechat"] as const;
export const homePath = (locale: Locale) => locale === "en" ? "/en/" : "/";
export const postPath = (locale: Locale, slug: string) => homePath(locale) + "blog/" + slug + "/";
export const profile = "https://github.com/codeasyai";
export const project = profile + "/day-by-day";
