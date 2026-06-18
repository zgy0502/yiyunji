# 遗韵集 - 非遗数字文化平台

## 项目概述

**遗韵集** 是一个专注于中国非物质文化遗产的一站式数字化平台，集非遗百科资料库、非遗文旅出行指南、匠人文创商城于一体，附带民俗活动日历、AI非遗智能助手、付费会员增值服务。面向大学生、国风爱好者、研学人群、文旅从业者。

**技术栈**：Next.js 14 + TypeScript + Tailwind CSS + shadcn/ui + Framer Motion

## 快速开始

```bash
cd yiyunji
npm install
npm run dev
```

访问 http://localhost:3000

## 项目目录结构

```
yiyunji/
├── src/
│   ├── app/                          # Next.js 14 App Router 页面
│   │   ├── layout.tsx                # 根布局（导航栏 + 页脚 + AI悬浮入口）
│   │   ├── page.tsx                  # 首页（10个板块）
│   │   ├── globals.css               # 全局样式（国风主题变量）
│   │   ├── heritage/                 # 非遗百科资料库
│   │   │   ├── page.tsx              # 列表页（筛选+搜索+分页）
│   │   │   └── [id]/page.tsx         # 详情页（基础信息+工艺流程+传承人）
│   │   ├── map/                      # 非遗文旅地图
│   │   │   ├── page.tsx              # 地图页（筛选+卡片列表+简易地图）
│   │   │   └── [id]/page.tsx         # 点位详情
│   │   ├── shop/                     # 匠人文创商城
│   │   │   ├── page.tsx              # 商城首页（分类+商品网格）
│   │   │   └── [id]/page.tsx         # 商品详情
│   │   ├── calendar/                 # 民俗活动日历
│   │   │   └── page.tsx              # 活动列表（月份筛选+卡片）
│   │   ├── ai-assistant/             # AI非遗助手
│   │   │   └── page.tsx              # 对话页面
│   │   ├── member/                   # 会员中心
│   │   │   └── page.tsx              # 套餐选择+单次付费服务
│   │   ├── login/                    # 登录
│   │   │   └── page.tsx
│   │   ├── register/                 # 注册
│   │   │   └── page.tsx
│   │   ├── profile/                  # 个人中心
│   │   │   └── page.tsx              # 六Tab面板
│   │   ├── community/                # UGC社区
│   │   │   └── page.tsx              # 打卡帖子列表+发布弹窗
│   │   └── admin/                    # 后台管理面板
│   │       ├── layout.tsx            # 管理后台侧边栏布局
│   │       ├── page.tsx              # 数据看板
│   │       ├── heritage/page.tsx     # 非遗词条管理
│   │       ├── shops/page.tsx        # 店铺管理
│   │       ├── activities/page.tsx   # 活动/点位管理
│   │       ├── ugc/page.tsx          # UGC审核
│   │       ├── orders/page.tsx       # 订单管理
│   │       └── settings/page.tsx     # 网站配置
│   ├── components/
│   │   ├── layout/                   # 布局组件
│   │   │   ├── Navbar.tsx            # 固定顶部导航栏
│   │   │   ├── Footer.tsx            # 底部页脚
│   │   │   └── AIFloatingButton.tsx  # AI悬浮对话入口
│   │   ├── home/                     # 首页板块组件
│   │   │   ├── HeroBanner.tsx        # 全屏国风轮播
│   │   │   ├── ValueProps.tsx        # 平台价值简介
│   │   │   ├── QuickEntries.tsx      # 快速入口卡片
│   │   │   ├── HeritagePreview.tsx   # 精选非遗推荐
│   │   │   ├── SpotPreview.tsx       # 热门文旅点位
│   │   │   ├── ActivityPreview.tsx   # 民俗活动预告
│   │   │   ├── ArtisanShowcase.tsx   # 匠人风采展示
│   │   │   ├── MemberPromo.tsx       # 会员权益引导
│   │   │   └── UGCShowcase.tsx       # UGC打卡展示
│   │   ├── heritage/                 # 非遗百科组件
│   │   │   ├── HeritageFilters.tsx   # 多级分类筛选
│   │   │   └── HeritageCard.tsx      # 非遗卡片
│   │   ├── map/                      # 文旅地图组件
│   │   │   └── MapFilters.tsx        # 地图筛选
│   │   ├── ai/                       # AI组件
│   │   │   └── AIChatBox.tsx         # 对话聊天框
│   │   └── ui/                       # 通用UI组件
│   ├── context/
│   │   └── AuthContext.tsx           # 用户认证上下文
│   ├── lib/
│   │   ├── types.ts                  # TypeScript 类型定义
│   │   ├── mock-data.ts              # Mock 演示数据
│   │   └── utils.ts                  # 工具函数
│   └── hooks/                        # 自定义 hooks（预留）
```

## 页面路由一览

| 路由 | 页面 | 说明 |
|------|------|------|
| `/` | 首页 | 10个板块完整展示 |
| `/heritage` | 非遗百科 | 分类筛选+搜索+分页列表 |
| `/heritage/[id]` | 非遗详情 | 基础信息/工艺流程/传承人 |
| `/map` | 文旅地图 | 点位列表+简易地图示意 |
| `/map/[id]` | 点位详情 | 地址/体验项目/避坑指南 |
| `/shop` | 匠人商城 | 分类筛选+商品网格 |
| `/shop/[id]` | 商品详情 | 非遗溯源/规格/评价 |
| `/calendar` | 民俗日历 | 按月份筛选活动 |
| `/ai-assistant` | AI非遗助手 | 预设问答+对话 |
| `/member` | 会员中心 | 套餐选择+单次付费 |
| `/login` | 登录 | 支持多账号 |
| `/register` | 注册 | 表单验证 |
| `/profile` | 个人中心 | 六Tab管理面板 |
| `/community` | UGC社区 | 打卡发布+互动 |
| `/admin` | 管理后台 | 数据看板 |
| `/admin/heritage` | 非遗管理 | CRUD操作 |
| `/admin/shops` | 店铺管理 | 审核/编辑 |
| `/admin/activities` | 活动管理 | 活动+点位管理 |
| `/admin/ugc` | UGC审核 | 内容审核 |
| `/admin/orders` | 订单管理 | 订单列表+详情 |
| `/admin/settings` | 网站配置 | 轮播+推荐位 |

## 特色功能

### 1. 国风UI设计
- 低饱和度青黛(#3d6b6b)、朱砂(#c45a3a)、米白(#faf8f2)主色调
- 宋体/楷体中文排版
- 水墨渐变动效、毛玻璃效果
- 全站响应式，手机端触控友好

### 2. 权限分级体系
- **游客**：浏览首页、基础百科、地图
- **登录用户**：收藏、评论、AI对话、发帖
- **会员**：高清素材下载、完整AI报告、无广告
- **管理员**：后台运营管理

### 3. AI智能助手
- 全站悬浮入口，随时问答
- 科普非遗知识、推荐体验点
- 生成科普文案、规划旅行路线
- 约束：仅文化科普，不做其他咨询

### 4. 商业化模块
- 会员套餐：月卡26.9元/年卡148元
- 单次付费：旅行报告29.9元、PPT定制19.9元
- 数字素材商城：纹样素材9.9元起

## 测试账号

| 账号 | 密码 | 角色 |
|------|------|------|
| demo | 任意 | 普通用户 |
| member | 任意 | 会员用户 |
| admin | 任意 | 管理员 |

## 数据与接口

当前所有数据使用 **Mock 数据**（位于 `src/lib/mock-data.ts`），预留接口对接位置：

- **支付接口**：`/api/payment` 目录预留
- **地图API**：`/api/map` 目录预留
- **对象存储**：图片URL可直接替换为OSS/CDN地址
- **真实API**：各page.tsx中调用mock数据的位置可替换为fetch调用

## 迭代计划

### 第一期（当前）
- [x] 项目搭建与目录结构
- [x] 国风UI主题设计
- [x] 首页10大板块
- [x] 非遗百科（列表+详情）
- [x] 文旅地图（列表+详情+简易地图）
- [x] 匠人商城（列表+详情）
- [x] 民俗活动日历
- [x] AI非遗助手（全站悬浮+全屏）
- [x] 会员与付费体系
- [x] 个人中心
- [x] UGC社区
- [x] 后台管理面板
- [x] 登录/注册
- [x] Mock数据系统

### 第二期（建议）
- [ ] 接入真实地图API（高德/百度）
- [ ] 接入微信/支付宝支付
- [ ] 搭建后端API服务
- [ ] 用户注册验证
- [ ] 图片/视频上传（OSS）

### 第三期（建议）
- [ ] 对接大模型API（文心一言/通义千问）
- [ ] 直播/短视频功能
- [ ] 多语言支持
- [ ] SEO优化
- [ ] PWA离线访问
- [ ] 数据统计分析

## 设计规范

### 色彩系统
- **青黛 (ink)**：主色，用于导航、按钮、标题
- **朱砂 (cinnabar)**：强调色，用于CTA、促销、重要标识
- **米白 (rice/parchment)**：背景色，卡片底色
- **玉色 (jade)**：辅助色，用于成功状态、数字素材

### 字体
- 标题：Noto Serif SC（宋体）
- 正文：Noto Sans SC（黑体）

## 免责声明

本站所有展示的图片、视频、人物信息等素材**仅用于演示目的**，正式上线后将替换为获得传承人授权的真实素材。如有版权问题请联系处理。