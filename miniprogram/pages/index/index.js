// pages/index/index.js —— 首页
const app = getApp();
const dataApi = require('../../utils/data.js');
const store = require('../../utils/store.js');
const fmt = require('../../utils/format.js');

Page({
  data: {
    navH: 64,
    categories: [],
    categoryId: 'all',
    keyword: '',
    goods: [],
    cartCount: 0,
    priceRange: { min: 0, max: 0 }
  },

  onLoad() {
    this.setData({
      navH: app.globalData.navH,
      categories: dataApi.CATEGORIES,
      priceRange: dataApi.priceRange()
    });
    this.refresh();
  },

  onShow() {
    this.syncTabBar();
    this.refresh();
  },

  /** 同步自定义 tabBar 选中态与角标 */
  syncTabBar() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 0 });
      if (this.getTabBar().refresh) this.getTabBar().refresh();
    }
  },

  /** 按当前分类 + 关键字刷新列表 */
  refresh() {
    const list = dataApi.queryGoods(this.data.categoryId, this.data.keyword);
    this.setData({
      goods: list.map(g => this.decorate(g)),
      cartCount: store.cartCount()
    });
  },

  /** 展示层数据加工（价格拆分 / 销量缩写） */
  decorate(g) {
    const p = dataApi.splitMoney(g.price);
    return {
      id: g.id,
      name: g.name,
      subtitle: g.subtitle,
      image: g.image,
      tag: (g.tags && g.tags[0]) || '',
      tagGold: !!(g.tags && g.tags.indexOf('旗舰') > -1),
      priceInt: p.int,
      priceDec: p.dec,
      originText: g.originPrice ? dataApi.money(g.originPrice) : '',
      salesText: fmt.salesText(g.sales)
    };
  },

  onSearch(e) {
    this.setData({ keyword: e.detail.value });
    this.refresh();
  },

  clearSearch() {
    this.setData({ keyword: '' });
    this.refresh();
  },

  onCategory(e) {
    const id = e.currentTarget.dataset.id;
    if (id === this.data.categoryId) return;
    this.setData({ categoryId: id });
    this.refresh();
  },

  /** 加入购物车（阻止冒泡，不跳详情） */
  onAdd(e) {
    const id = e.currentTarget.dataset.id;
    const goods = dataApi.getGoodsById(id);
    const count = store.addToCart(id, '默认', 1, goods && goods.stock);
    this.setData({ cartCount: count });
    this.syncTabBar();
    wx.showToast({ title: '已加入购物车', icon: 'none', duration: 1200 });
  },

  goDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: '/pages/detail/detail?id=' + id });
  },

  goCart() {
    wx.switchTab({ url: '/pages/cart/cart' });
  }
});