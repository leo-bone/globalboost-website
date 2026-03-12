# GlobalBoost - 海外推广服务网站

专业的海外推广、KOL合作和内容营销服务平台。

## 🌐 Vercel部署指南

### 第一步: 推送到GitHub

1. **初始化Git仓库**:
```bash
git init
git add .
git commit -m "Initial commit"
```

2. **创建GitHub仓库**:
   - 访问 https://github.com/new
   - 创建新仓库(例如: globalboost-website)
   - 不要初始化README或.gitignore(我们已经有了)

3. **推送代码**:
```bash
git remote add origin https://github.com/你的用户名/globalboost-website.git
git branch -M main
git push -u origin main
```

### 第二步: 部署到Vercel

1. **注册/登录Vercel**:
   - 访问 https://vercel.com
   - 使用GitHub账号登录

2. **导入项目**:
   - 点击 "Add New" → "Project"
   - 选择你的GitHub仓库 `globalboost-website`
   - 点击 "Import"

3. **配置项目**:
   - Project Name: 输入项目名称(例如: globalboost)
   - Framework Preset: 选择 "Other"
   - Root Directory: 保持默认 `./`
   - 点击 "Deploy"

4. **等待部署**:
   - 约30-60秒后部署完成
   - 您会得到一个Vercel域名(如: https://globalboost.vercel.app)

### 第三步: 配置自定义域名

1. **在Vercel中添加域名**:
   - 进入项目 → Settings → Domains
   - 点击 "Add" 输入您的域名(例如: globalboost.com)
   - 选择要绑定的域名

2. **在腾讯云DNS中添加解析**:
   - 登录腾讯云DNS控制台
   - 找到您的域名
   - 添加以下记录:

   **方式1: 使用A记录(如果Vercel提供了IP)**
   ```
   类型: A
   主机记录: @
   记录值: [Vercel提供的IP地址]
   TTL: 600
   ```

   **方式2: 使用CNAME记录(推荐)**
   ```
   类型: CNAME
   主机记录: @
   记录值: cname.vercel-dns.com
   TTL: 600
   ```

   **添加www子域名(可选)**
   ```
   类型: CNAME
   主机记录: www
   记录值: cname.vercel-dns.com
   TTL: 600
   ```

3. **验证配置**:
   - 等待DNS生效(通常5-30分钟)
   - Vercel会自动验证
   - 验证成功后会显示绿色勾选

### 第四步: 启用HTTPS

Vercel会自动为自定义域名配置SSL证书,无需手动操作。

## 🚀 自动部署

配置完成后,每次推送代码到GitHub,Vercel会自动部署:

```bash
git add .
git commit -m "更新内容"
git push
```

## 📱 预览部署

Vercel会为每个Git分支创建预览URL,方便测试:

- **main分支**: 生产环境(您的正式域名)
- **其他分支**: 预览环境(自动生成的域名)

## 🔧 常见问题

### 1. 部署失败
- 检查vercel.json配置是否正确
- 查看Vercel部署日志

### 2. 域名无法访问
- 等待DNS生效(最多48小时)
- 检查DNS解析记录是否正确
- 使用 nslookup 命令检查: `nslookup yourdomain.com`

### 3. HTTPS证书错误
- 等待5-10分钟,Vercel会自动配置
- 检查域名解析是否正确

## 📊 监控和分析

Vercel提供:
- 访问统计
- 性能监控
- 错误追踪
- 分析报告

## 🔄 后续迁移到腾讯云Lighthouse

当需要迁移到腾讯云Lighthouse时:

1. 在腾讯云购买服务器
2. 我帮您部署代码
3. 修改域名DNS解析
4. 完成迁移

## 📞 技术支持

- Vercel文档: https://vercel.com/docs
- 腾讯云文档: https://cloud.tencent.com/document/product

---

**部署完成后,您的网站就可以被全世界访问了!** 🎉
