# 余客严选 · 液态玻璃购物小程序

> 一套**原生微信小程序**购物商城源码，采用 iO 风格的「液态玻璃」(Liquid Glass) 视觉设计，深色高级商务质感，零构建、零依赖，导入微信开发者工具即可运行。

## ✨ 项目亮点

- 🪟 **液态玻璃 UI**：基于 `backdrop-filter` 的毛玻璃卡片、悬浮胶囊 tabBar、内高光描边与冷调投影，还原 Apple 风格质感
- 🌙 **深色高级质感**：深空墨底色 `#07080B` + 苹果蓝强调色 `#3D8BFF`，简约商务风
- 📱 **完整购物链路**：首页浏览 → 商品详情 → 加入购物车 → 确认订单 → 提交订单 → 订单管理，闭环可跑通
- 🧩 **零图片依赖**：所有图标均为内联 SVG（CSS 类实现），商品图为在线占位图，无需本地素材
- 🛠️ **原生开发**：纯 WXML / WXSS / JS / JSON，无框架、无 npm 构建，开箱即用
- 📦 **状态持久化**：购物车、订单、收货地址均通过 `wx.setStorageSync` 本地缓存
- 🛡️ **健壮性增强**：库存封顶防超卖、订单号防重复、金额全整数分运算、手机号脱敏
- ✅ **零依赖自检**：内置 `npm run check` 语法校验脚本，改动后一键验证所有 JS
- 📖 **配套完整教程**：从注册账号、导入运行，到数据对接、微信支付、上线发布，10 章详细指南

## 📱 功能页面

| 页面 | 路径 | 说明 |
|------|------|------|
| 首页 | `pages/index` | Hero 头图、搜索、分类、商品列表 |
| 商品详情 | `pages/detail` | 图片轮播、规格选择、加购/立即购买 |
| 购物车 | `pages/cart` | 勾选、增减数量、金额汇总、去结算 |
| 确认订单 | `pages/checkout` | 收货地址、商品清单、提交订单 |
| 订单列表 | `pages/orders` | 状态筛选、去支付、确认收货 |
| 个人中心 | `pages/profile` | 用户卡片、数据统计、功能入口 |

底部为自定义悬浮玻璃 tabBar（首页 / 购物车 / 订单 / 我的），带购物车角标。

## 🎨 设计系统

项目在 `app.wxss` 中集中定义了设计令牌（CSS 变量）：

| 令牌 | 值 | 用途 |
|------|----|------|
| `--bg` | `#07080B` | 页面底色（深空墨） |
| `--surface` | `#12141A` | 卡片底色 |
| `--glass` | `rgba(255,255,255,0.06)` | 玻璃层底色 |
| `--glass-border` | `rgba(255,255,255,0.12)` | 玻璃内高光边 |
| `--accent` | `#3D8BFF` | 唯一强调色（苹果蓝） |
| `--text` | `#F5F5F7` | 主文字 |

玻璃材质核心配方：

```wxss
.glass {
  background: rgba(255,255,255,0.06);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border: 2rpx solid rgba(255,255,255,0.12);
  box-shadow: 0 8rpx 32rpx rgba(0,0,0,0.4);
  border-radius: 28rpx;
}
```

> 兼容性：iOS 微信内置浏览器完美支持 `backdrop-filter`；Android 部分机型降级为半透明底色，已通过 `rgba` 底色保证可读性。

## 📂 目录结构

```
.
├── miniprogram/                  # 微信小程序源码（导入此目录）
│   ├── app.js                    # 全局入口
│   ├── app.json                  # 页面注册 / tabBar / 导航配置
│   ├── app.wxss                  # 设计令牌 + 玻璃组件 + 内联图标库
│   ├── project.config.json       # 项目配置（AppID 为游客模式）
│   ├── sitemap.json              # 搜索收录配置
│   ├── custom-tab-bar/           # 自定义悬浮玻璃导航
│   ├── utils/
│   │   ├── data.js               # 商品 Mock 数据 + 价格工具
│   │   ├── store.js              # 购物车/订单/地址状态管理
│   │   └── format.js             # 展示层格式化（销量/时间/手机号脱敏）
│   └── pages/                    # 6 个功能页面
│       ├── index/  detail/  cart/
│       └── checkout/  orders/  profile/
├── preview/
│   └── miniprogram-preview.html  # 浏览器预览版（可直接打开看效果）
├── docs/
│   └── 微信小程序搭建与对接教程.md  # 10 章完整教程
├── scripts/
│   └── check.js                  # JS 语法自检脚本（零依赖）
├── package.json                  # npm scripts 入口
└── .gitignore                    # 忽略本地配置/依赖/密钥
```

## ✅ 代码自检

改动 JS 后，运行语法检查确保没有低级错误（需本机安装 Node.js）：

```bash
npm run check
# 输出：✓ 语法检查通过，共校验 12 个 JS 文件
```

脚本基于 Node 内置 `vm.Script`，**无需安装任何 npm 依赖**。

## 🚀 快速开始

1. 下载 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. 打开工具 → 小程序 → 「导入项目」
3. 项目目录选择本仓库的 `miniprogram/` 文件夹
4. AppID 填写你的真实 AppID（或选「测试号」体验，当前配置为 `touristappid` 游客模式）
5. 点击「导入」，模拟器自动加载，即可看到 8 个商品卡片

**不想装工具？** 直接双击打开 `preview/miniprogram-preview.html`，即可在浏览器里预览界面效果。

## 📖 完整文档

从注册账号到上线发布，全流程见 **[微信小程序搭建与对接教程](docs/微信小程序搭建与对接教程.md)**：

1. 准备工作（注册账号 / 获取 AppID / 安装工具）
2. 导入项目并本地运行
3. 目录结构说明
4. 设计系统与视觉规范
5. 数据对接：从 Mock 到真实后端
6. 微信支付对接（统一下单 / 拉起支付 / 结果回调）
7. 上线发布流程
8. 域名白名单与安全配置
9. 常见问题 FAQ
10. 可选：云开发方案

## 🔌 对接真实后端

当前商品数据为本地 Mock（`utils/data.js`），对接后端只需两步：

1. 新建 `utils/request.js` 封装 `wx.request`（教程 5.1 节提供完整代码）
2. 将 `data.js` 中的 `queryGoods()` 等函数替换为接口调用，失败时回退 Mock（教程 5.2 节）

订单、支付、地址管理等接口约定见教程第 5.4、6 节。

## ⚠️ 注意事项

- 个人主体小程序**无法开通微信支付**，如需支付请使用企业/个体工商户主体
- 正式上线需在小程序后台配置服务器域名白名单（`request` / `downloadFile` 合法域名）
- 商品图使用 `picsum.photos` 在线占位图，正式环境请替换为自己的图片域名
- 当前 AppID 为 `touristappid`（游客模式），正式开发请替换为你自己的 AppID

## 📄 License

本项目仅供学习交流使用，可自由修改和商用，但请保留出处。使用微信相关能力时请遵守 [微信小程序平台运营规范](https://developers.weixin.qq.com/miniprogram/product/)。

---

Made with 🪟 & ❤️ · 余客严选
