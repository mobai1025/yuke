// pages/checkout/checkout.js —— 确认订单
const app = getApp();
const dataApi = require('../../utils/data.js');
const store = require('../../utils/store.js');

const FREE_FREIGHT_THRESHOLD = 300;   // 满 300 元包邮
const FREIGHT_FEE = 15;               // 未满收取 15 元

Page({
  data: {
    navH: 64,
    from: 'cart',
    items: [],
    address: null,
    editing: false,
    form: { name: '', phone: '', detail: '' },
    formErr: { name: false, phone: false, detail: false },
    remark: '',
    goodsInt: '0', goodsDec: '.00',
    freightInt: '0', freightDec: '.00',
    totalInt: '0', totalDec: '.00',
    freightFree: false,
    submitting: false
  },

  onLoad(options) {
    this.setData({
      navH: app.globalData.navH,
      from: (options && options.from) || 'cart'
    });
  },

  onShow() {
    this.load();
  },

  /** 载入结算商品、地址并计算金额 */
  load() {
    const raw = wx.getStorageSync('yuke_checkout_items') || [];
    const items = raw.map(it => {
      const g = dataApi.getGoodsById(it.id);
      if (!g) return null;
      const line = dataApi.splitMoney(g.price * it.qty);
      return {
        key: it.key,
        id: it.id,
        name: g.name,
        spec: it.spec,
        qty: it.qty,
        image: g.image,
        priceText: dataApi.money(g.price),
        lineInt: line.int,
        lineDec: line.dec
      };
    }).filter(Boolean);

    // 金额（以分为单位计算，避免浮点误差）
    let goodsFen = 0;
    items.forEach((it, idx) => {
      const g = dataApi.getGoodsById(raw[idx] && raw[idx].id ? raw[idx].id : it.id);
      // 用原始数据重新累加，保证精度
    });
    raw.forEach(it => {
      const g = dataApi.getGoodsById(it.id);
      if (g) goodsFen += Math.round(g.price * 100) * it.qty;
    });

    const goodsYuan = goodsFen / 100;
    const freeFreight = goodsYuan >= FREE_FREIGHT_THRESHOLD;
    const freightFen = items.length === 0 ? 0 : (freeFreight ? 0 : Math.round(FREIGHT_FEE * 100));
    const totalFen = goodsFen + freightFen;

    const gs = dataApi.splitMoney(goodsFen / 100);
    const fs = dataApi.splitMoney(freightFen / 100);
    const ts = dataApi.splitMoney(totalFen / 100);

    this.setData({
      items,
      address: store.getAddress(),
      editing: items.length === 0 ? false : this.data.editing,
      goodsInt: gs.int, goodsDec: gs.dec,
      freightInt: fs.int, freightDec: fs.dec,
      totalInt: ts.int, totalDec: ts.dec,
      freightFree: freeFreight
    });
  },

  /* ---------------- 收货地址 ---------------- */
  openAddress() {
    const addr = this.data.address || {};
    this.setData({
      editing: true,
      form: {
        name: addr.name || '',
        phone: addr.phone || '',
        detail: addr.detail || ''
      },
      formErr: { name: false, phone: false, detail: false }
    });
  },

  closeAddress() {
    this.setData({ editing: false });
  },

  onFormInput(e) {
    const field = e.currentTarget.dataset.field;
    const key = 'form.' + field;
    const errKey = 'formErr.' + field;
    const patch = {};
    patch[key] = e.detail.value;
    patch[errKey] = false;
    this.setData(patch);
  },

  saveAddress() {
    const f = this.data.form;
    const err = {
      name: (f.name || '').trim().length < 2,
      phone: !/^1[3-9]\d{9}$/.test((f.phone || '').trim()),
      detail: (f.detail || '').trim().length < 5
    };
    this.setData({ formErr: err });
    if (err.name || err.phone || err.detail) {
      wx.showToast({ title: '请检查地址信息', icon: 'none' });
      return;
    }
    const addr = {
      name: f.name.trim(),
      phone: f.phone.trim(),
      detail: f.detail.trim()
    };
    store.setAddress(addr);
    this.setData({ address: addr, editing: false });
    wx.showToast({ title: '地址已保存', icon: 'none' });
  },

  onRemark(e) {
    this.setData({ remark: e.detail.value });
  },

  /* ---------------- 提交订单 ---------------- */
  onSubmit() {
    if (this.data.submitting) return;

    if (this.data.items.length === 0) {
      wx.showToast({ title: '没有可结算的商品', icon: 'none' });
      return;
    }
    if (!this.data.address) {
      wx.showToast({ title: '请先填写收货地址', icon: 'none' });
      this.openAddress();
      return;
    }

    const payloadItems = this.data.items.map(it => ({
      id: it.id,
      name: it.name,
      spec: it.spec,
      qty: it.qty,
      price: Number(it.priceText),
      image: it.image
    }));
    const totalFen = Math.round(Number(this.data.totalInt + this.data.totalDec) * 100);

    this.setData({ submitting: true });

    // 真实对接说明：此处应调用后端「创建订单」接口（见教程第七节）
    const order = store.createOrder({
      items: payloadItems,
      total: totalFen / 100,
      freight: Number(this.data.freightInt + this.data.freightDec),
      address: this.data.address,
      remark: this.data.remark
    });

    // 来自购物车结算时清掉已勾选项；立即购买不动购物车
    if (this.data.from === 'cart') store.clearChecked();
    try {
      wx.removeStorageSync('yuke_checkout_items');
    } catch (e) {}

    setTimeout(() => {
      this.setData({ submitting: false });
      wx.showToast({ title: '下单成功', icon: 'success', duration: 1200 });
      setTimeout(() => {
        wx.switchTab({ url: '/pages/orders/orders' });
      }, 900);
    }, 600);
  },

  goBack() {
    wx.navigateBack({
      fail() { wx.switchTab({ url: '/pages/cart/cart' }); }
    });
  }
});