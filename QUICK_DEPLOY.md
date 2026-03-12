# 快速部署指南 - 5分钟上线

## 📋 前置准备

- ✅ GitHub账号
- ✅ Vercel账号(用GitHub登录)
- ✅ 腾讯云域名

## 🚀 部署步骤

### 1️⃣ 创建GitHub仓库(2分钟)

```bash
# 初始化Git
git init
git add .
git commit -m "Initial commit"

# 创建GitHub仓库后,运行:
git remote add origin https://github.com/你的用户名/globalboost-website.git
git branch -M main
git push -u origin main
```

**创建GitHub仓库**: https://github.com/new

---

### 2️⃣ 部署到Vercel(2分钟)

1. 访问 https://vercel.com
2. 点击 "Add New" → "Project"
3. 选择刚才创建的仓库
4. 点击 "Import"
5. 点击 "Deploy"

完成!你会得到类似: `https://globalboost.vercel.app`

---

### 3️⃣ 绑定自定义域名(3分钟)

#### 在Vercel中:
- 进入项目 → Settings → Domains
- 添加你的域名(如: globalboost.com)
- 复制显示的CNAME记录

#### 在腾讯云DNS中:
- 进入域名解析
- 添加记录:
  ```
  类型: CNAME
  主机记录: @
  记录值: cname.vercel-dns.com
  ```

- 如果需要www子域名,再添加一条:
  ```
  类型: CNAME
  主机记录: www
  记录值: cname.vercel-dns.com
  ```

---

## ✅ 验证部署

等待5-30分钟后,访问:
- https://yourdomain.com
- https://www.yourdomain.com

## 🔄 更新网站

以后每次更新,只需要:

```bash
git add .
git commit -m "更新内容"
git push
```

Vercel会自动部署!

## 📱 实时预览

每个Git分支都有独立预览URL:
- main分支 → 生产环境
- 其他分支 → 预览环境

## 💡 提示

- **DNS生效时间**: 5分钟 - 48小时不等
- **HTTPS**: 自动配置,无需手动操作
- **免费额度**: 100GB带宽/月
- **超出后**: 按需付费(¥0.15/GB)

## 🆘 遇到问题?

查看完整文档: `DEPLOYMENT.md`

---

**🎉 恭喜!你的网站现在可以被全世界访问了!**
