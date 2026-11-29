# dsh-html-run-preview

一个 DeepSeek Harness（DSH）Web UI 插件，旨在**还原 DeepSeek 网页版的交互体验**：在聊天界面的 `html` / `htm` 代码块顶部操作栏（与「复制」按钮同一排）添加「**运行**」按钮，点击后即可在右侧边栏即时预览 HTML 运行结果。

## 功能特性

- **还原 DeepSeek 网页版体验**：自动识别聊天中的 `html` / `htm` 代码块，在右上角操作栏（换行、复制按钮同排）嵌入「运行」按钮，点开即在右侧栏直接运行预览。
- **右侧边栏即时预览**：点击后自动展开并聚焦右侧边栏的「HTML 预览」标签页，通过独立沙箱 `iframe` 实时渲染 HTML、CSS 与 JavaScript。
- **流式生成实时同步**：如果在代码块仍在生成时点击运行，内容会自动防抖刷新，并在生成完成时立即更新为最终版本。
- **实用预览工具栏**：支持**桌面 / 移动端（375px）视口切换**、**复制 HTML 源码**、**下载 `.html` 文件**以及**重新运行**（支持绑定标签页刷新快捷键）。
- **原生主题与双语适配**：自动适配 DSH 明暗主题与中英文界面语言。

## 兼容版本与运行要求

- **DSH 目标版本**：已基于 `v0.2.2-rc.5` 验证（适配 DeepSeek Harness `0.2.x` Web / Desktop 界面）。
- **支持平台与组件依赖**：DSH Web UI 与 Desktop 桌面端（依赖内置的 `@deepseek-ai/dsh-client-ui-chat`、`@deepseek-ai/dsh-client-ui-sidebar-right` 与 `@deepseek-ai/dsh-client-locale`，无头 CLI 模式不加载前端插件）。
- **运行环境**：Node.js `>=20`，支持 `Blob` URL 与 `iframe` sandbox 的现代浏览器或 Electron 环境。
- **安全与权限边界**：预览内容运行在 `sandbox="allow-scripts allow-forms allow-modals"`（不授予 `allow-same-origin`）隔离沙箱中，无法访问 Harness 主页面的 DOM、Cookie 或本地存储；插件不发起任何额外网络请求。

## 安装方式

### 通过 npm 安装（推荐）

Web 端 profile：

```sh
dsh plugin --profile web add dsh-html-run-preview
```

Desktop 桌面端 profile：

```sh
dsh plugin --profile desktop add dsh-html-run-preview
```

也可以直接在 DSH 界面的 **插件（Plugins）** → **添加插件（Add plugin）** 中输入包名 `dsh-html-run-preview` 安装。

### 通过 GitHub 源码安装

```sh
dsh plugin --profile web add github:littlefish04/dsh-html-run-preview
```

## 开源协议

[MIT](./LICENSE)
