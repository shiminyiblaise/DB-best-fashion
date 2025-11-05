# 项目构建指南

## 技术栈

本项目使用以下技术构建：

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## 环境要求

确保您的系统已安装 Node.js 和 npm。

推荐使用 nvm 安装 Node.js：[nvm 安装指南](https://github.com/nvm-sh/nvm#installing-and-updating)

## 安装依赖

```sh
npm install
```

## 开发服务器

启动开发服务器，支持热重载和即时预览：

```sh
npm run dev
```

## 构建项目

构建生产版本：

```sh
npm run build
```

## 预览构建结果

预览构建后的项目：

```sh
npm run preview
```

## 项目结构

```
src/
├── components/     # UI 组件
├── pages/         # 页面组件
├── hooks/         # 自定义 hooks
├── lib/           # 工具库
└── main.tsx       # 应用入口
```
