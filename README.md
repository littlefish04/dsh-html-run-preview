# dsh-html-run-preview

一个 DeepSeek Harness（DSH）Web UI 插件：在聊天界面的 `html` / `htm` 代码块顶部操作栏（与「复制」按钮同一排）添加「**运行**」按钮，点击后即可在右侧边栏即时预览 HTML 运行结果。

## 功能特性

- **与复制按钮同排的运行入口**：自动识别聊天中的 `html` / `htm` 代码块，在右上角操作栏（换行、复制按钮旁）嵌入「运行」按钮。
- **右侧边栏即时预览**：点击后自动展开并聚焦右侧边栏的「HTML 预览」标签页，通过独立沙箱 `iframe`（`sandbox="allow-scripts allow-forms allow-modals"`，不赋予 `allow-same-origin`）实时渲染 HTML、CSS 与 JavaScript，确保无法访问 Harness 主页面权限。
- **流式生成实时同步**：如果在代码块仍在生成时点击运行，内容会自动防抖刷新，并在生成完成时立即更新为最终版本。
- **实用预览工具栏**：支持**桌面 / 移动端（375px）视口切换**、**复制 HTML 源码**、**下载 `.html` 文件**以及**重新运行**（支持绑定标签页刷新快捷键）。
- **原生主题与双语适配**：自动适配 DSH 明暗主题与中英文界面语言。

## 安装方式

### 通过 npm 安装

```sh
dsh plugin --profile <你的profile名称> add dsh-html-run-preview
```

也可以直接在 DSH Web 界面的 **插件（Plugins）** → **添加插件（Add plugin）** 中输入包名 `dsh-html-run-preview` 安装。

### 通过 GitHub 安装

```sh
dsh plugin --profile <你的profile名称> add github:littlefish04/dsh-html-run-preview
```

## 开源协议

[MIT](./LICENSE)
