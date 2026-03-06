# FluxPay Front

FluxPay 是一个基于 Vue 3 + TypeScript + Vite 构建的现代化财务管理系统后台。本项目采用极简、高级的视觉设计语言，旨在提供卓越的用户体验。

## 📁 目录结构说明

```text
src/
├── api/             # API 接口请求定义 (按模块划分)
│   ├── auth.ts      # 认证相关 (登录、登出、刷新Token)
│   ├── user.ts      # 用户管理相关
│   └── menu.ts      # 菜单管理相关
├── assets/          # 静态资源
│   ├── css/         # 全局样式与设计系统 (design-system.css)
│   ├── icons/       # 自定义图标
│   └── images/      # 图片资源
├── components/      # 公共业务组件
│   └── ui/          # 基础 UI 组件 (Button, Input 等)
├── layouts/         # 页面布局组件
│   └── MainLayout.vue # 核心后台布局
├── router/          # 路由配置与权限守卫
├── stores/          # Pinia 状态管理
│   └── modules/     # 按模块划分的状态存储
├── types/           # TypeScript 类型/接口定义 (.d.ts)
├── utils/           # 工具函数 (request.ts, 格式化工具等)
└── views/           # 页面组件 (按模块划分)
    ├── auth/        # 认证模块页面 (Login)
    ├── system/      # 系统管理模块
    │   ├── user/    # 用户管理
    │   └── menu/    # 菜单管理
    └── dashboard/   # 控制台/仪表盘
```

## 🛠️ 技术栈
- **Vue 3**: Composition API (Setup)
- **TypeScript**: 类型安全
- **Vite**: 构建工具
- **Pinia**: 状态管理
- **Vue Router**: 路由系统
- **Lucide Vue**: 现代化图标库
- **Axios**: 网络请求

## 🚀 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 代码格式化
npm run format

# 项目打包
npm run build
```

## 🎨 设计规范
项目使用 `src/assets/css/design-system.css` 中定义的 CSS 变量来统一视觉风格。包括：
- **颜色**: 深色背景 (`#0f172a`)，渐变主色 (`#6366f1` -> `#06b6d4`)
- **效果**: 玻璃拟态 (Glassmorphism)，背景虚化 (Backdrop Blur)
- **动画**: 模块化进入动画 (Fade In, Slide)
