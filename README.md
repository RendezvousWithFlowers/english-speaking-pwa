# 英语口语 12 周 · English Speaking PWA

成人日常英语口语的独立 PWA（第 1 周课程已按学习者反馈升级为 A1+ 向 A2 过渡的难度：自然寒暄、复合句、连接词 because/but/so/although、追问与自由造句）：手机和电脑都能打开，可安装到手机桌面，课程可离线使用。

- 12 周 / 6 个阶段，每阶段 2 周，阶段结束由 AI 语音重教薄弱点并检测，过关再进入下一阶段
- 每天 60 分钟自主学习（5+15+15+15+10）+ 30 分钟 AI 语音带教（10+10+10）
- 中文辅助可一键开关，随阶段推进逐步退出
- 第 1 周完整课程已内置并进阶（自然寒暄 → 完整自我介绍 → 城市生活 → 工作家人 → 时间安排 → 习惯喜好 → 综合检测）；第 2–12 周课程按学习者的错误逐周加入

## 文件结构

```
english-speaking-pwa/
├── index.html            页面结构（含 iOS 安装指引卡片）
├── styles.css            移动优先样式，含刘海屏安全区适配
├── app.js                课程数据（文件上半部分）+ 全部交互逻辑
├── manifest.webmanifest  PWA 清单（相对路径，根目录/子路径都能装）
├── sw.js                 Service Worker 离线缓存
└── icons/                192/512/maskable PNG、180 apple-touch-icon、SVG
```

无任何外部 CDN / 网络依赖，离线缓存完整。

## 功能

- **今日学习**：Day 1–7 切换、每日目标、60+30 分钟任务清单（勾选自动保存）、专注计时器（5/10/15/25 分钟）
- **课程**：每天 ≤10 个单词、5 个核心句（中文意思 + 发音小提示）、影子跟读、句型替换、开口小任务、情景对话脚本、自由口语话题
- **发音与跟读**：`speechSynthesis` 美式发音（原音/慢速）；支持时用 `SpeechRecognition` 做跟读检测并打分；不支持时用录音回放 + 自评兜底（iPhone 上这是主要路径）
- **复习本**：自评「还不行」或跟读检测 <70 分的句子自动收集，可重试、标记掌握
- **12 周地图**：6 阶段总览，后续阶段锁定，检测过关后解锁
- **进度**：完成天数/任务/待复习统计；导出/导入 JSON 在设备间搬运；可重置（带确认）
- **安装**：支持 `beforeinstallprompt` 的浏览器显示「安装到桌面」按钮；iPhone 上显示醒目的 Safari 添加到主屏幕指引

## 重要说明（当前版本的边界）

- 这是**静态 PWA**，本身没有实时 AI 语音对话，也没有账号同步。
- AI 带教流程：应用内点「复制今日小结发给 Muse」→ 粘贴到 Muse 对话 → 发送语音。Muse 按 10 分钟结构化带教纠错重说 + 10 分钟情景对话 + 10 分钟自由口语陪练，并记录薄弱点。
- 进度保存在每台设备浏览器的 `localStorage` 里。换设备时用「我的进度 → 导出/导入」搬运；将来加后端后可做自动同步。
- 语音识别在 iOS Safari 上通常不可用或不稳定，应用已做好录音回放 + 自评的完整兜底；桌面 Chrome 上识别效果最好。
- 例句中的 `Li`、`Shanghai`、年龄 `thirty`、电话号码均为示例，请替换成自己的真实信息；不要把真实电话号码告诉陌生人。

## 部署（GitHub Pages）

本项目是纯静态站点，无构建步骤。当前部署在 GitHub Pages：

- 仓库：https://github.com/RendezvousWithFlowers/english-speaking-pwa
- 网址：https://rendezvouswithflowers.github.io/english-speaking-pwa/

开启方式：仓库 Settings → Pages → Build and deployment → Source 选 **Deploy from a branch**，Branch 选 `main` / `(root)`，点 Save。之后每次推送到 `main` 分支都会自动更新站点。

注意：PWA 安装与 Service Worker 要求 HTTPS（GitHub Pages 域名自带）或 localhost。

待补：`icons/` 下的 4 个 PNG 图标（icon-192、icon-512、icon-maskable-512、apple-touch-icon）尚未上传到仓库，补传后 iPhone 主屏幕图标即为设计图。离线缓存已做容错，缺少 PNG 不影响使用。

更新课程内容后，除了改 `app.js`，记得把 `sw.js` 里的 `CACHE_VERSION` 改大一位（如 `v1` → `v2`），让已安装的设备刷新缓存。

## 安装到桌面

**iPhone（Safari）**

1. 用 Safari 打开部署好的网址（不要用微信等 App 的内置浏览器）
2. 点「分享」按钮
3. 向下滑动，点「添加到主屏幕」
4. 点右上角「添加」，桌面出现「英语口语」图标

**Android（Chrome）**

- 打开网址后点页面顶部的「安装到桌面」按钮；或点浏览器菜单「⋮」→「安装应用 / 添加到主屏幕」

**电脑（Chrome / Edge）**

- 点地址栏右侧的安装图标，或菜单里的「安装应用」

## 本地预览

```bash
cd english-speaking-pwa
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```

## 扩展后续周次

课程数据集中在 `app.js` 上半部分的 `WEEK1` 数组，每日结构为
`goal / words / sentences / shadowing / drills / speakingTask / roleplay / freeTalk`。
新增周次时按同样结构追加数据，并把 `sw.js` 的 `CACHE_VERSION` 递增。
