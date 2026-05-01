# 👗 FitVision AI - 虚拟试衣项目

一个基于 Next.js 的智能虚拟试衣应用，让您在购买前就能看到衣服穿在身上的效果！

## ✨ 功能特性

- 📸 **两种输入模式：支持图片 URL 或文件上传
- 👕 **多种服装类型：上衣、下装、连衣裙
- 🎨 **美观的 UI 界面，响应式设计
- 📝 **历史记录功能
- 🌙 **深色/浅色模式支持
- ⚡ **快速便捷的使用体验

## 🚀 快速开始（3 步启动）

### 方法一：双击启动（最简单）

**直接双击：** `启动项目.bat`

### 方法二：手动启动

```powershell
# 进入项目目录
cd c:\Users\Administrator\Desktop\新建文件夹\virtual-try-on

# 安装依赖（首次运行）
npm install

# 启动开发服务器
npm run dev
```

打开浏览器访问：**http://localhost:3000**

---

## 📦 项目结构

```
virtual-try-on/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── try-on/
│   │   │       └── route.ts        # 虚拟试衣 API
│   │   ├── try-on/
│   │   │   └── page.tsx            # 试衣页面
│   │   ├── page.tsx                # 首页
│   │   ├── layout.tsx              # 根布局
│   │   └── globals.css             # 全局样式
│   └── types/
│       └── index.ts                # 类型定义
├── 启动项目.bat                     # 一键启动脚本
├── 生产构建测试.bat                   # 构建测试脚本
├── DEPLOYMENT.md                     # 部署指南
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## 🔧 技术栈

- **框架**: Next.js 14.2.15（稳定版）
- **语言**: TypeScript
- **样式**: Tailwind CSS 3.4.14
- **图标**: Lucide React
- **React**: 18.3.1

---

## 📝 使用示例

### 测试 URL

您可以使用以下示例 URL 进行测试：
- 人物图片: `https://ark-project.tos-cn-beijing.volces.com/doc_image/seedream4_imagesToimage_1.png
- 服装图片: `https://ark-project.tos-cn-beijing.volces.com/doc_image/seedream4_imagesToimage_2.png

### 操作步骤

1. 访问 http://localhost:3000/try-on
2. 选择输入模式（图片 URL 或上传文件）
3. 输入或上传您的照片
4. 输入或上传服装图片
5. 选择服装类型
6. 点击"生成预览"按钮
7. 查看试衣效果！

---

## 🚀 部署上线

详细部署步骤请查看：**DEPLOYMENT.md**

### 快速部署到 Vercel（推荐）

1. 将代码推送到 GitHub
2. 访问 [vercel.com](https://vercel.com)
3. 导入项目
4. 点击 Deploy

1-2 分钟即可完成部署！

---

## 📜 可用命令

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start

# 代码检查
npm run lint
```

---

## 🔌 接入真实 AI 服务

当前 API 是模拟实现。要接入真实的虚拟试衣 AI 服务，请修改：
`src/app/api/try-on/route.ts`

详见 DEPLOYMENT.md 中的详细说明。

---

## 💡 常见问题

### 端口被占用？

修改 `package.json` 中的端口号，或者运行：
```bash
npm run dev -- -p 3001
```

### 文件锁定错误？

1. 关闭所有 Node.js 进程
2. 删除 `node_modules` 和 `package-lock.json`
3. 重新运行 `npm install`

---

## 📄 相关文档

- 📖 [部署指南](./DEPLOYMENT.md)

---

## 🎉 开始使用

现在就双击 `启动项目.bat` 开始体验吧！

祝您使用愉快！👗✨
