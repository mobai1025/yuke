// app.js —— 全局入口与运行时数据
const store = require('./utils/store.js');

App({
  globalData: {
    statusBarHeight: 20,   // 状态栏高度（px）
    navH: 64,              // 自定义导航栏总高度（px）= 状态栏 + 44
    brand: '余客严选',
    user: {
      nickName: '余客',
      avatarText: '余',
      level: 'BLACK CARD'
    }
  },

  onLaunch() {
    // 1) 计算自定义导航栏高度（状态栏 + 44px 内容区）
    let statusBarHeight = 20;
    try {
      const info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
      statusBarHeight = info.statusBarHeight || 20;
    } catch (e) {
      statusBarHeight = 20;
    }
    this.globalData.statusBarHeight = statusBarHeight;
    this.globalData.navH = statusBarHeight + 44;

    // 2) 预热本地数据（购物车 / 订单 / 收货地址）
    store.init();
  }
});