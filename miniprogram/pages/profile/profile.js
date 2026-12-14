// pages/profile/profile.js —— 个人中心
const app = getApp();
const store = require('../../utils/store.js');
const fmt = require('../../utils/format.js');

Page({
  data: {
    navH: 64,
    user: {},
    stats: { total: 0, unpaid: 0, paid: 0, done: 0 },
    cartCount: 0,
    addressText: '未设置',
    version: 'v1.1.0'
  },

  onLoad() {
    this.setData({
      navH: app.globalData.navH,
      user: app.globalData.user
    });
  },

  onShow() {
    this.syncTabBar();
    this.refresh();
  },

  syncTabBar() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 3 });
      if (this.getTabBar().refresh) this.getTabBar().refresh();
    }
  },

  refresh() {
    const addr = store.getAddress();
    this.setData({
      stats: store.orderStats(),
      cartCount: store.cartCount(),
      addressText: addr ? (addr.name + ' · ' + fmt.maskPhone(addr.phone)) : '未设置'
    });
  },

  goTab(e) {
    const url = e.currentTarget.dataset.url;
    wx.switchTab({ url });
  },

  onContact() {
    wx.showModal({
      title: '联系我',
      content: 'QQ / 邮箱：209382141\n\n点「复制QQ号」后，打开 QQ 搜索该号码即可找到我、加好友或访问我的 QQ 主页。',
      confirmText: '复制QQ号',
      cancelText: '知道了',
      confirmColor: '#3D8BFF',
      success: (res) => {
        if (res.confirm) {
          wx.setClipboardData({
            data: '209382141',
            success() { wx.showToast({ title: '已复制QQ号', icon: 'none' }); }
          });
        }
      }
    });
  },

  onAddress() {
    if (!this.data.addressText || this.data.addressText === '未设置') {
      wx.showToast({ title: '下单时可填写收货地址', icon: 'none' });
      return;
    }
    const addr = store.getAddress();
    wx.showModal({
      title: '默认收货地址',
      content: addr.name + '  ' + addr.phone + '\n' + addr.detail,
      showCancel: false,
      confirmColor: '#3D8BFF'
    });
  },

  onAbout() {
    wx.showModal({
      title: '关于余客严选',
      content: '每款商品都由团队实物试用 30 天以上才决定上架。宁可少，不肯将就。\n\n' + this.data.version,
      showCancel: false,
      confirmColor: '#3D8BFF'
    });
  }
});