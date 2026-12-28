# CoverView

> 快速为博客生成封面图片的开源工具，本仓库为 [多元青年](https://dyqn.com) 线上使用的版本。

CoverView 是一个纯前端工具：选择主题、填写标题与作者、挑一个图标或底纹，几秒内即可导出符合各平台尺寸的封面图。所有处理都在浏览器本地完成，不会上传你的任何内容。

![CoverView 首页预览](docs/preview.png)

## 在线体验

站点：<https://dyqn.com>

## 功能

- 12 种封面主题：背景图、极简、现代、潮流、描边、预览、手机模型，以及微信、小红书、抖音、B 站、知乎专属样式
- 8 种字体、18 种底纹图案，文字与背景颜色可自定义
- 内置 devicon 开发图标库与平台品牌图标，并支持上传自定义图标（含 SVG）
- 按常见平台预设封面尺寸：Hashnode、Dev.to、Hugo FixIt、稀土掘金、微信公众号、小红书、抖音、B 站，以及 16:9、5:4 等常用比例
- 支持粘贴剪贴板图片，或通过 Unsplash 在线检索配图
- 导出 PNG / JPEG / SVG，JPEG 可调压缩质量
- 简体中文 / English 双语界面，自动跟随浏览器语言

## 技术栈

- React 19 + TypeScript
- Vite 6（SWC 编译插件）
- Tailwind CSS 4
- React Router 7
- i18next / react-i18next（多语言）
- dom-to-image-more（导出图片）

## 快速开始

环境要求：Node.js 22+，pnpm 9。

```bash
pnpm install
pnpm dev
```

默认开发地址为 <http://127.0.0.1:5173>。

## 环境变量

复制 `.env.example` 为 `.env` 后按需填写：

| 变量 | 说明 |
| --- | --- |
| `REACT_APP_UNSPLASH_ACCESS_KEY` | Unsplash 公共访问密钥，用于编辑器中的图片搜索；不填则该功能不可用，其余功能不受影响 |
| `REACT_APP_AUTHOR` | 封面默认作者名 |

这些变量在构建时由 `vite.config.ts` 通过 `loadEnv` 注入，修改后需重新启动开发服务器或重新构建。

## 构建与部署

```bash
pnpm build    # 类型检查 + 产出静态文件到 dist/
pnpm preview  # 本地预览构建产物
pnpm lint     # ESLint 检查
```

项目面向 EdgeOne Pages 部署，配置见 `edgeone.json`：

- 安装命令：`pnpm install --frozen-lockfile`
- 构建命令：`pnpm build`
- 输出目录：`dist`
- 路由重写：所有路径回退到 `index.html`（单页应用）

部署时需在平台控制台配置与上表相同的环境变量。

## 目录结构

```
src/
├── assets/      图标、品牌 SVG 与封面示例图
├── common/      公共常量与工具函数
├── components/  通用组件（Header、Footer、分页等）
├── hooks/       自定义 hooks（截图、本地存储等）
├── i18n/        中英文文案
├── services/    主题、图片生成、Unsplash 检索等业务逻辑
├── styles/      全局样式与各主题样式
└── views/       页面：Home（首页）、Editor（编辑器）、Faq（常见问题）
```

## 路由

| 路径 | 页面 |
| --- | --- |
| `/` | 首页 |
| `/editor` | 封面编辑器 |
| `/faq` | 常见问题 |

## 致谢

本项目基于以下开源作品二次开发：

- [rutikwankhade/CoverView](https://github.com/rutikwankhade/CoverView) — 原始项目
- [Lruihao/CoverView](https://github.com/Lruihao/CoverView) — 中文增强版本

## 许可证

[MIT](LICENSE)
