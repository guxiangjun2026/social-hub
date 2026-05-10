# SocialHub - 科技质感社交网络平台

一个现代化、功能完整的社交网络平台，采用科技感十足的深色主题设计。

## ✨ 功能特性

- 📱 **响应式布局** - 完美适配桌面端和移动端
- 🎨 **科技质感UI** - 深色主题、磨砂玻璃效果、渐变配色
- 📝 **动态发布** - 支持文字和图片动态发布
- 👍 **社交互动** - 点赞、评论、分享功能
- 👥 **好友管理** - 搜索、添加、管理好友
- 📬 **消息中心** - 实时通知和互动消息
- 📖 **故事圈** - 好友故事展示
- 🏠 **个人主页** - 用户信息和动态展示

## 🛠️ 技术栈

- **React 18** - 前端框架
- **TypeScript** - 类型安全
- **Vite 5** - 快速构建工具
- **Tailwind CSS 3** - 原子化样式
- **Zustand** - 状态管理
- **React Router DOM 6** - 路由管理
- **Lucide React** - 图标库

## 🚀 快速开始

### 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

### 一键部署到 GitHub Pages

#### 方法一: 使用自动部署脚本 (推荐)

1. 安装 GitHub CLI:
   ```bash
   # Windows
   winget install GitHub.cli
   
   # macOS
   brew install gh
   
   # Linux
   sudo apt install gh
   ```

2. 登录 GitHub:
   ```bash
   gh auth login
   ```

3. 运行部署脚本:
   ```bash
   ./deploy.sh
   ```

4. 按照提示完成仓库创建和部署

5. 启用 GitHub Pages:
   - 访问 https://github.com/YOUR_USERNAME/social-hub/settings/pages
   - Source: Deploy from a branch
   - Branch: master (或 main)
   - 文件夹: / (root)
   - 点击 Save

#### 方法二: 手动部署

1. 在 GitHub 上创建新仓库

2. 关联本地仓库:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/social-hub.git
   git branch -M main
   git push -u origin main
   ```

3. 按照方法一的第 5 步启用 Pages

### 访问地址

部署完成后，你的网站将在以下地址可访问:

```
https://guxiangjun2026.github.io/social-hub/
```

---

## 🚀 快速部署 (guxiangjun2026)

### 一键命令

在你的本地项目目录运行:

```bash
# 1. 登录 GitHub
gh auth login

# 2. 创建仓库并推送
gh repo create social-hub --public --source=. --push

# 3. 启用 GitHub Pages
# 访问: https://github.com/guxiangjun2026/social-hub/settings/pages
```

## 📁 项目结构

```
/workspace/
├── src/
│   ├── components/         # 组件库
│   │   ├── layout/       # 布局组件
│   │   ├── feed/         # 动态功能组件
│   │   ├── profile/      # 个人主页组件
│   │   ├── friends/      # 好友组件
│   │   ├── messages/     # 消息组件
│   │   └── common/       # 通用组件
│   ├── pages/            # 页面
│   ├── context/          # 状态管理
│   ├── data/            # Mock 数据
│   └── utils/           # 工具函数
├── .trae/documents/     # 项目文档
├── deploy.sh            # 一键部署脚本
└── package.json
```

## 📝 项目文档

- [产品需求文档](.trae/documents/产品需求文档.md)
- [技术架构文档](.trae/documents/技术架构文档.md)

## 🎯 可用脚本

```bash
npm run dev       # 启动开发服务器
npm run build     # 构建生产版本
npm run preview   # 预览构建结果
npm run check     # TypeScript 类型检查
npm run lint      # 代码检查
```

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**Built with ❤️ by SocialHub Team**
