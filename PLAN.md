# GreenLink CPaaS 官网 — 执行计划

## 一、 项目信息

| 项目 | 说明 |
|------|------|
| 项目名称 | GreenLink CPaaS 官方门户 |
| 技术栈 | Vue 3 (Option API) + Tailwind CSS + vue-i18n + VueUse |
| 类型 | 单页面展示型官网 |

---

## 二、 资源配置（已确认）

| 资源 | 路径/值 |
|------|---------|
| Logo | `images/logo.jpg` |
| 品牌 | GreenLink |
| 登录 URL | http://47.129.60.215/#/login |
| API 文档 URL | http://47.129.60.215/docs/#/OTP |
| Telegram | @Greenlink888 |
| 产品矩阵参考 | `images/product.png` |

---

## 三、 模块实现清单

| 序号 | 模块 | 实现要点 |
|------|------|----------|
| 1 | 导航栏 | Logo、产品锚点、API 入口、中英切换、登录跳转；移动端汉堡菜单 |
| 2 | 公司介绍 | 品牌与业务介绍文案 |
| 3 | 产品矩阵 | 参考 `images/product.png` 布局，产品分类卡片 |
| 4 | 合作伙伴 | 幻灯片轮播，占位图（图片后续提供） |
| 5 | Hero Section | 特色说明、核心数据（供应商数、年限、送达率）数字动态展示、CTA 按钮 |
| 6 | 页脚 | 联系方式、工作时间、版权信息 |
| 7 | 联系侧边栏 | 固定右侧，随页面滑动动态展示（Telegram 等） |
| 8 | 首屏/滚动动画 | 使用 VueUse 实现过渡动画 |

---

## 四、 执行阶段

### Phase 1：项目初始化

| 步骤 | 操作 | 产出 |
|------|------|------|
| 1.1 | Vite 创建 Vue 3 项目 | 项目骨架 |
| 1.2 | 安装 Tailwind CSS、vue-i18n、VueUse | 依赖就绪 |
| 1.3 | 配置目录结构、Tailwind 主色（科技绿 #10B981） | 基础配置 |

### Phase 2：核心布局

| 步骤 | 操作 | 产出 |
|------|------|------|
| 2.1 | 配置 vue-i18n（zh/en） | 国际化语言包 |
| 2.2 | 实现 Header 导航栏 | 响应式导航 |
| 2.3 | 实现 ContactSidebar 联系侧边栏 | 固定侧边栏 |

### Phase 3：内容模块

| 步骤 | 操作 | 产出 |
|------|------|------|
| 3.1 | Hero Section（含动态数字） | 首屏 |
| 3.2 | 公司介绍 Section | 介绍区块 |
| 3.3 | 产品矩阵 Section（参考 product.png） | 产品展示 |
| 3.4 | 合作伙伴 Section（幻灯片） | 品牌背书 |
| 3.5 | Footer 页脚 | 页脚 |

### Phase 4：动画与收尾

| 步骤 | 操作 | 产出 |
|------|------|------|
| 4.1 | VueUse 首屏/滚动过渡动画 | 动画效果 |
| 4.2 | 联系侧边栏随滚动动态展示 | 交互优化 |
| 4.3 | 全端响应式与 i18n 联调 | 最终验收 |

---

## 五、 产出结构（预估）

```
greenlink/
├── src/
│   ├── App.vue
│   ├── main.js
│   ├── assets/
│   ├── components/
│   │   ├── Header.vue
│   │   ├── HeroSection.vue
│   │   ├── AboutSection.vue
│   │   ├── ProductsSection.vue
│   │   ├── PartnersSection.vue
│   │   ├── ContactSidebar.vue
│   │   └── Footer.vue
│   └── locales/
│       ├── zh.js
│       └── en.js
├── public/
├── images/
├── package.json
├── vite.config.js
└── tailwind.config.js
```

---

## 六、 待补充资源

- [ ] `images/logo.jpg` — 确认已存在
- [ ] `images/product.png` — 产品矩阵参考图
- [ ] 合作伙伴 Logo 图片 — 幻灯片素材
