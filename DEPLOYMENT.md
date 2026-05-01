# 🚀 虚拟试衣项目 - 部署上线完整指南

## ✅ 项目状态确认

项目已准备好部署！已使用稳定版本：
- ✅ Next.js 14.2.15（稳定生产版本）
- ✅ React 18.3.1
- ✅ Tailwind CSS 3.4.14
- ✅ 所有依赖版本已固定

---

## 🔧 第一步：本地环境准备

### 1.1 清理并重新安装依赖

**在 PowerShell（管理员身份）中运行：**

```powershell
# 进入项目目录
cd c:\Users\Administrator\Desktop\新建文件夹\virtual-try-on

# 清理旧文件
if (Test-Path "node_modules") { Remove-Item -Recurse -Force "node_modules" }
if (Test-Path "package-lock.json") { Remove-Item "package-lock.json" -Force }
if (Test-Path ".next") { Remove-Item -Recurse -Force ".next" }

# 清理 npm 缓存
npm cache clean --force

# 重新安装依赖
npm install
```

### 1.2 测试本地开发服务器

```powershell
# 启动开发服务器
npm run dev
```

打开浏览器访问：**http://localhost:3000**

✅ 应该可以看到首页和试衣页面！

---

## 🏗️ 第二步：生产环境构建

### 2.1 构建测试

```powershell
# 构建生产版本
npm run build
```

✅ 构建成功后，继续下一步！

### 2.2 本地生产环境测试

```powershell
# 启动生产服务器
npm start
```

访问：**http://localhost:3000**

---

## 🌐 第三步：部署到 Vercel（推荐，最简单）

### 3.1 使用 Vercel Dashboard

1. **推送到 GitHub/GitLab**
   - 在项目根目录初始化 git
   - 推送到您的仓库

2. **访问 vercel.com**
   - 用 GitHub 账号登录
   - 点击 "New Project"
   - 选择您的仓库
   - 点击 "Deploy"

3. **等待部署完成**
   - 约 1-2 分钟
   - 获得免费的 `.vercel.app` 域名

### 3.2 使用 Vercel CLI（备选）

```powershell
# 安装 Vercel CLI
npm install -g vercel

# 登录
vercel login

# 部署（开发环境）
vercel

# 部署到生产环境
vercel --prod
```

---

## 🔄 第四步：部署到其他平台

### 4.1 Netlify

1. 访问 [netlify.com](https://netlify.com)
2. 连接 GitHub 仓库
3. 配置：
   - Build command: `npm run build`
   - Publish directory: `.next`
4. 点击 Deploy

### 4.2 Docker（自己的服务器）

创建 `Dockerfile`：

```dockerfile
FROM node:20-alpine AS base

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
```

构建并运行：
```bash
docker build -t virtual-try-on .
docker run -p 3000:3000 virtual-try-on
```

### 4.3 传统服务器（Node.js）

```bash
# 在服务器上
cd /path/to/project
npm ci
npm run build
npm start

# 使用 PM2 守护进程
npm install -g pm2
pm2 start npm --name "virtual-try-on" -- start
```

---

## 📋 部署检查清单

部署完成后，请确认：

- [ ] 首页可以正常访问
- [ ] 试衣页面可以正常打开
- [ ] API 路由 `/api/try-on` 可以正常调用
- [ ] 图片可以正常加载
- [ ] 所有交互功能正常
- [ ] 移动端适配正常

---

## 🔌 接入真实 AI 服务（可选但推荐）

当前 API 是模拟的。要接入真实 AI：

### 示例：接入第三方 API

修改 `src/app/api/try-on/route.ts`：

```typescript
// 替换模拟部分，调用真实的 AI 服务
const AI_SERVICE_URL = 'https://your-ai-service.com/api/try-on';

const response = await fetch(AI_SERVICE_URL, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_API_KEY'
  },
  body: JSON.stringify({
    person_image: personImage,
    clothing_image: clothingImage,
    clothing_type: clothingType
  })
});

const aiResult = await response.json();
```

---

## 📞 需要帮助？

如遇问题：
1. 检查控制台错误
2. 查看构建日志
3. 确认所有依赖正确安装

祝您部署顺利！🎉
