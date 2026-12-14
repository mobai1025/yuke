# 更新日志

本项目遵循语义化版本（SemVer）。格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)。

## [1.1.0] - 2026-12-14

### 新增
- `utils/format.js`：统一展示层格式化工具（销量缩写、时间格式化、手机号脱敏）
- `scripts/check.js`：零依赖 JS 语法自检脚本，`npm run check` 一键校验
- `package.json`：npm scripts 入口
- `.gitignore`：忽略本地配置、依赖目录与密钥文件
- 个人中心收货地址手机号脱敏展示，保护隐私

### 修复
- 删除 `checkout.js` 中一段无实际作用的死循环代码（原第 58-62 行空 `forEach`）
- 修复订单号在毫秒级连续下单时可能重复的问题（追加 4 位随机数）
- `sumChecked()` 原注释声明的返回值与实际不符，补全为含 `fenTotal/original/saved` 的完整金额汇总

### 优化
- 购物车加购 / 改数量增加**库存封顶**校验，防止超卖
  - `addToCart(id, spec, qty, stock)` / `updateQty(key, qty, stock)` 新增可选库存参数
  - 详情页加购前按「已选数量 + 购物车已有同规格数量」双重校验
- 金额计算统一使用 `dataApi.yuanToFen()`，全整数「分」运算规避浮点误差
- 销量、时间格式化逻辑从各页面抽取到公共模块，消除 3 处重复实现
- README 补充代码自检、健壮性说明与更新后的目录结构

## [1.0.0] - 2026-12-14

### 新增
- 初始版本：6 个功能页面的原生微信小程序购物商城
- 液态玻璃（Liquid Glass）深色 UI 设计系统
- 自定义悬浮玻璃 tabBar
- 购物车 / 订单 / 地址本地状态管理
- 浏览器预览版 HTML
- 10 章《搭建与对接教程》
