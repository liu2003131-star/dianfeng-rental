# 巅峰租号 - 游戏账号租赁 + 电竞官网

Vue 3 + Vite + Tailwind CSS 构建的游戏账号租赁平台前端原型。

## 技术栈

- **框架**: Vue 3 (Composition API + `<script setup>`)
- **构建**: Vite 5
- **路由**: Vue Router 4
- **样式**: Tailwind CSS 3
- **语言**: JavaScript

## 页面

| 路由 | 页面 | 说明 |
|------|------|------|
| `/` | 首页 | Hero、精选账号、热门租赁、电竞资讯预览 |
| `/accounts` | 账号列表 | 筛选（游戏/段位/价格/搜索）、账号卡片 |
| `/account/:id` | 账号详情 | 详情展示、租用弹窗、相关账号 |
| `/news` | 电竞资讯 | 分类筛选、资讯列表 |
| `/news/:id` | 资讯详情 | 文章内容、相关资讯 |
| `/about` | 关于我们 | 公司介绍、联系方式、FAQ |

## 启动

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建
npm run build

# 预览构建结果
npm run preview
```

## 项目结构

```
src/
├── main.js              # 入口
├── App.vue              # 根组件
├── style.css            # 全局样式 + Tailwind
├── router/
│   └── index.js         # 路由配置
├── data/
│   ├── games.js         # 游戏数据
│   ├── accounts.js      # 账号 mock 数据
│   └── news.js          # 资讯 mock 数据
├── components/
│   ├── AppHeader.vue    # 顶部导航
│   ├── AppFooter.vue    # 底部
│   ├── HeroBanner.vue   # 首页 Hero
│   ├── AccountCard.vue  # 账号卡片
│   ├── NewsCard.vue     # 资讯卡片
│   └── FilterBar.vue    # 筛选栏
└── views/
    ├── Home.vue         # 首页
    ├── Accounts.vue     # 账号列表
    ├── AccountDetail.vue # 账号详情
    ├── News.vue         # 资讯列表
    ├── NewsDetail.vue   # 资讯详情
    └── About.vue        # 关于我们
```
