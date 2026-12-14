// custom-tab-bar/index.js —— 悬浮液态玻璃 tabBar
const store = require('../utils/store.js');

Component({
  data: {
    selected: 0,
    cartCount: 0,
    list: [
      { pagePath: '/pages/index/index',   text: '首页',   icon: 'icon-home' },
      { pagePath: '/pages/cart/cart',     text: '购物车', icon: 'icon-cart' },
      { pagePath: '/pages/orders/orders', text: '订单',   icon: 'icon-order' },
      { pagePath: '/pages/profile/profile', text: '我的', icon: 'icon-user' }
    ]
  },

  lifetimes: {
    attached() {
      this.refresh();
    }
  },

  pageLifetimes: {
    show() {
      this.refresh();
    }
  },

  methods: {
    /** 刷新角标（购物车件数） */
    refresh() {
      this.setData({ cartCount: store.cartCount() });
    },

    /** 点击切换 */
    onTap(e) {
      const index = e.currentTarget.dataset.index;
      const path = e.currentTarget.dataset.path;
      if (index === this.data.selected) return;
      wx.switchTab({ url: path });
      this.setData({ selected: index });
    }
  }
});