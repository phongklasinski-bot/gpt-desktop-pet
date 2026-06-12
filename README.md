# GPT小团子

一只住在 Windows 桌面上的 GPT 小团子。它透明、无边框、始终置顶，可以拖来拖去；点一下会随机说句话，右键可以切换置顶、隐藏气泡或退出。

小团子完全由 SVG 和 CSS 绘制，不依赖外部图片。

## 功能

- 透明、无边框、默认始终置顶的桌面宠物窗口
- 鼠标拖动，自动限制在当前显示器工作区内
- 点击随机气泡文案和轻量动画
- 原生右键菜单：置顶/取消置顶、隐藏气泡、退出
- 安全的 Electron 配置：关闭 Node 集成，使用 `preload` 暴露最小 IPC API

## 环境要求

- Windows 10 或更高版本
- Node.js 18 或更高版本
- npm

## 安装与启动

在本仓库根目录执行：

```powershell
npm install
npm start
```

开发时也可以运行：

```powershell
npm run dev
```

## 打包

生成 Windows 便携版：

```powershell
npm run dist
```

输出文件位于仓库内的 `release/` 目录。仅生成未打包目录可执行：

```powershell
npm run pack
```

## 项目结构

```text
.
├── package.json
├── README.md
└── src
    ├── main.js       # Electron 主进程、窗口与右键菜单
    ├── preload.js    # 安全 IPC 桥接
    ├── index.html    # 小团子 SVG
    ├── styles.css    # 透明窗口视觉与动画
    └── renderer.js   # 拖动、点击气泡交互
```
