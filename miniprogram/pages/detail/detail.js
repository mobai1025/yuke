// pages/detail/detail.js —— 商品详情
const app = getApp();
const dataApi = require('../../utils/data.js');
const store = require('../../utils/store.js');
const fmt = require('../../utils/format.js');

Page({
  data: {
    navH: 64,
    goods: null,
    specIndex: 0,
    qty: 1,
    current: 0,
    cartCount: 0
  },

  onLoad(options) {
    const id = (options && options.id) || 'g1';
    const raw = dataApi.getGoodsById(id);
    if (!raw) {
      wx.showToast({ title: '商品不存在', icon: 'none' });
      setTimeout(() => wx.navigateBack(), 800);
      return;
    }
    const p = dataApi.splitMoney(raw.price);
    this.setData({
      navH: app.globalData.navH,
      cartCount: store.cartCount(),
      goods: {
        id: raw.id,
        name: raw.name,
        subtitle: raw.subtitle,
        images: raw.images && raw.images.length ? raw.images : [raw.image],
        tags: raw.tags || [],
        specName: raw.specName || '规格',
        specOptions: raw.specOptions || ['默认'],
        desc: raw.desc,
        features: raw.features || [],
        priceInt: p.int,
        priceDec: p.dec,
        originText: raw.originPrice ? dataApi.money(raw.originPrice) : '',
        salesText: fmt.salesText(raw.sales),
        stock: raw.stock
      }
    });
  },

  onShow() {
    this.setData({ cartCount: store.cartCount() });
  },

  /** 当前选中的规格文案 */
  currentSpec() {
    const g = this.data.goods;
    if (!g) return '默认';
    return g.specOptions[this.data.specIndex] || g.specOptions[0] || '默认';
  },

  onSwiper(e) {
    this.setData({ current: e.detail.current });
  },

  onSpec(e) {
    this.setData({ specIndex: e.currentTarget.dataset.index });
  },

  onQty(e) {
    const delta = Number(e.currentTarget.dataset.delta);
    const next = this.data.qty + delta;
    if (next < 1) return;
    if (this.data.goods && next > this.data.goods.stock) {
      wx.showToast({ title: '已达库存上限', icon: 'none' });
      return;
    }
    this.setData({ qty: next });
  },

  /** 加入购物车 */
  onAddCart() {
    const g = this.data.goods;
    const spec = this.currentSpec();
    // 以「当前已选数量 + 购物车中同规格已有数量」校验库存，避免重复加购超卖
    const existing = store.getCart()
      .filter(it => it.key === store.itemKey(g.id, spec))
      .reduce((n, it) => n + it.qty, 0);
    if (existing + this.data.qty > g.stock) {
      wx.showToast({ title: '库存不足', icon: 'none' });
      return;
    }
    const count = store.addToCart(g.id, spec, this.data.qty, g.stock);
    this.setData({ cartCount: count });
    wx.showToast({ title: '已加入购物车', icon: 'none' });
  },

  /** 立即购买：写入临时结算数据后跳转确认订单页 */
  onBuyNow() {
    const g = this.data.goods;
    const spec = this.currentSpec();
    wx.setStorageSync('yuke_checkout_items', [{
      key: store.itemKey(g.id, spec),
      id: g.id,
      spec: spec,
      qty: this.data.qty,
      checked: true
    }]);
    wx.navigateTo({ url: '/pages/checkout/checkout?from=buynow' });
  },

  goCart() {
    wx.switchTab({ url: '/pages/cart/cart' });
  },

  goBack() {
    wx.navigateBack({
      fail() { wx.switchTab({ url: '/pages/index/index' }); }
    });
  }
});