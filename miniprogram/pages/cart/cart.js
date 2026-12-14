// pages/cart/cart.js —— 购物车
const app = getApp();
const dataApi = require('../../utils/data.js');
const store = require('../../utils/store.js');

Page({
  data: {
    navH: 64,
    items: [],
    allChecked: false,
    checkedQty: 0,
    totalInt: '0',
    totalDec: '.00',
    cartCount: 0,
    editing: false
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
      this.getTabBar().setData({ selected: 1 });
      if (this.getTabBar().refresh) this.getTabBar().refresh();
    }
  },

  /** 载入购物车并加工展示数据 */
  load() {
    const cart = store.getCart();
    const items = cart.map(it => {
      const g = dataApi.getGoodsById(it.id);
      if (!g) return null;
      const p = dataApi.splitMoney(g.price);
      return {
        key: it.key,
        id: it.id,
        name: g.name,
        spec: it.spec,
        qty: it.qty,
        checked: it.checked,
        image: g.image,
        priceInt: p.int,
        priceDec: p.dec,
        lineInt: dataApi.splitMoney(g.price * it.qty).int,
        lineDec: dataApi.splitMoney(g.price * it.qty).dec
      };
    }).filter(Boolean);

    // 金额汇总
    let fenTotal = 0, qty = 0;
    items.forEach(it => {
      const g = dataApi.getGoodsById(it.id);
      if (it.checked && g) {
        fenTotal += Math.round(g.price * 100) * it.qty;
        qty += it.qty;
      }
    });
    const sum = dataApi.splitMoney(fenTotal / 100);
    const allChecked = items.length > 0 && items.every(it => it.checked);

    this.setData({
      items,
      allChecked,
      checkedQty: qty,
      totalInt: sum.int,
      totalDec: sum.dec,
      cartCount: store.cartCount()
    });
  },

  onCheck(e) {
    const key = e.currentTarget.dataset.key;
    const checked = !e.currentTarget.dataset.checked;
    store.toggleCheck(key, checked);
    this.load();
    this.syncTabBar();
  },

  onCheckAll() {
    store.toggleAll(!this.data.allChecked);
    this.load();
  },

  onQty(e) {
    const { key, delta } = e.currentTarget.dataset;
    const item = this.data.items.find(it => it.key === key);
    if (!item) return;
    const next = item.qty + Number(delta);
    if (next < 1) return;
    const g = dataApi.getGoodsById(item.id);
    const stock = g && g.stock;
    if (stock && next > stock) {
      wx.showToast({ title: '已达库存上限', icon: 'none' });
      return;
    }
    store.updateQty(key, next, stock);
    this.load();
    this.syncTabBar();
  },

  onRemove(e) {
    const key = e.currentTarget.dataset.key;
    const name = e.currentTarget.dataset.name;
    wx.showModal({
      title: '移出购物车',
      content: '确定要移除「' + name + '」吗？',
      confirmColor: '#3D8BFF',
      success: (res) => {
        if (res.confirm) {
          store.removeItem(key);
          this.load();
          this.syncTabBar();
        }
      }
    });
  },

  goHome() {
    wx.switchTab({ url: '/pages/index/index' });
  },

  /** 去结算：把勾选项写入临时结算数据 */
  goCheckout() {
    if (this.data.checkedQty === 0) {
      wx.showToast({ title: '请先选择商品', icon: 'none' });
      return;
    }
    const items = store.getCheckedItems().map(it => ({ ...it, checked: true }));
    wx.setStorageSync('yuke_checkout_items', items);
    wx.navigateTo({ url: '/pages/checkout/checkout?from=cart' });
  },

  goDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: '/pages/detail/detail?id=' + id });
  }
});