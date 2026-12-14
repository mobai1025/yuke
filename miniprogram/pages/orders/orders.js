// pages/orders/orders.js —— 我的订单
const app = getApp();
const dataApi = require('../../utils/data.js');
const store = require('../../utils/store.js');

const FILTERS = [
  { id: 'all', name: '全部' },
  { id: 'unpaid', name: '待付款' },
  { id: 'paid', name: '待发货' },
  { id: 'done', name: '已完成' }
];

Page({
  data: {
    navH: 64,
    filters: FILTERS,
    filter: 'all',
    orders: [],
    stats: { total: 0, unpaid: 0, paid: 0, done: 0 }
  },

  onLoad() {
    this.setData({ navH: app.globalData.navH });
  },

  onShow() {
    this.syncTabBar();
    this.load();
  },

  syncTabBar() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 2 });
      if (this.getTabBar().refresh) this.getTabBar().refresh();
    }
  },

  /** 时间格式化 */
  fmtTime(ts) {
    const d = new Date(ts);
    const p = n => (n < 10 ? '0' + n : '' + n);
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate())
      + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  },

  load() {
    const list = store.getOrders();
    const filtered = this.data.filter === 'all'
      ? list
      : list.filter(o => o.status === this.data.filter);

    const decorated = filtered.map(o => {
      const fenTotal = Math.round((o.total || 0) * 100);
      const s = dataApi.splitMoney(fenTotal / 100);
      return {
        id: o.id,
        status: o.status,
        statusText: o.statusText,
        timeText: this.fmtTime(o.createTime),
        totalInt: s.int,
        totalDec: s.dec,
        qtySum: (o.items || []).reduce((n, it) => n + it.qty, 0),
        items: (o.items || []).slice(0, 3).map(it => ({
          id: it.id,
          name: it.name,
          spec: it.spec,
          qty: it.qty,
          image: it.image
        })),
        moreCount: Math.max(0, (o.items || []).length - 3)
      };
    });

    this.setData({ orders: decorated, stats: store.orderStats() });
  },

  onFilter(e) {
    const id = e.currentTarget.dataset.id;
    if (id === this.data.filter) return;
    this.setData({ filter: id }, () => this.load());
  },

  /** 模拟支付（对接微信支付见教程第七节） */
  onPay(e) {
    const id = e.currentTarget.dataset.id;
    wx.showModal({
      title: '模拟支付',
      content: '演示环境将直接标记为支付成功。接入微信支付后此处会调起真实收银台。',
      confirmText: '确认支付',
      confirmColor: '#3D8BFF',
      success: (res) => {
        if (res.confirm) {
          store.payOrder(id);
          this.load();
          wx.showToast({ title: '支付成功', icon: 'success' });
        }
      }
    });
  },

  onComplete(e) {
    const id = e.currentTarget.dataset.id;
    store.completeOrder(id);
    this.load();
    wx.showToast({ title: '已确认收货', icon: 'none' });
  },

  goHome() {
    wx.switchTab({ url: '/pages/index/index' });
  }
});