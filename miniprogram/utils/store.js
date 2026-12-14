// utils/store.js —— 购物车 / 订单 / 收货地址的本地状态管理
// 数据落盘使用 wx.setStorageSync，页面通过 getCart() 等方法读取。
// 对接真实后端时：把写操作改为「先本地乐观更新 + 再调接口」，读操作改为拉取服务端数据。

const CART_KEY = 'yuke_cart';
const ORDER_KEY = 'yuke_orders';
const ADDR_KEY = 'yuke_address';

let cart = [];
let orders = [];
let address = null;

/* ---------------- 初始化 ---------------- */
function init() {
  cart = safeGet(CART_KEY, []);
  orders = safeGet(ORDER_KEY, []);
  address = safeGet(ADDR_KEY, null);
}

function safeGet(key, fallback) {
  try {
    const v = wx.getStorageSync(key);
    return v || fallback;
  } catch (e) {
    return fallback;
  }
}

function safeSet(key, value) {
  try {
    wx.setStorageSync(key, value);
  } catch (e) {
    // 存储失败（如超限）时静默降级为内存态
  }
}

/* ---------------- 购物车 ---------------- */
/** 购物车条目的唯一键：商品 id + 规格 */
function itemKey(id, spec) {
  return id + '|' + (spec || '默认');
}

function getCart() {
  return cart.slice();
}

function saveCart() {
  safeSet(CART_KEY, cart);
}

/** 库存上限归一化：非法/缺省值视为不限（0） */
function normalizeStock(stock) {
  const n = Number(stock);
  return n > 0 ? Math.floor(n) : 0;
}

/**
 * 加入购物车（同商品同规格累加数量）
 * @param {string} id 商品 id
 * @param {string} spec 规格
 * @param {number} qty 数量
 * @param {number} [stock] 库存上限，传入后自动封顶，防止超卖
 * @returns {number} 购物车总件数
 */
function addToCart(id, spec, qty, stock) {
  const limit = normalizeStock(stock);
  let n = Math.max(1, parseInt(qty, 10) || 1);
  const key = itemKey(id, spec);
  const hit = cart.find(it => it.key === key);
  const current = hit ? hit.qty : 0;
  // 库存封顶：已在购物车中的数量 + 本次新增 不得超过库存
  if (limit > 0 && current + n > limit) n = limit - current;
  if (n <= 0) return cartCount();
  if (hit) {
    hit.qty += n;
  } else {
    cart.push({ key, id, spec: spec || '默认', qty: n, checked: true });
  }
  saveCart();
  return cartCount();
}

/**
 * 修改数量（最小 1，可选库存封顶）
 * @param {string} key 条目唯一键
 * @param {number} qty 目标数量
 * @param {number} [stock] 库存上限
 */
function updateQty(key, qty, stock) {
  const limit = normalizeStock(stock);
  let n = Math.max(1, parseInt(qty, 10) || 1);
  if (limit > 0 && n > limit) n = limit;
  const hit = cart.find(it => it.key === key);
  if (hit) hit.qty = n;
  saveCart();
}

/** 勾选 / 取消勾选单项 */
function toggleCheck(key, checked) {
  const hit = cart.find(it => it.key === key);
  if (hit) hit.checked = !!checked;
  saveCart();
}

/** 全选 / 取消全选 */
function toggleAll(checked) {
  cart.forEach(it => { it.checked = !!checked; });
  saveCart();
}

/** 删除单项 */
function removeItem(key) {
  cart = cart.filter(it => it.key !== key);
  saveCart();
}

/** 清空已勾选（下单成功后调用） */
function clearChecked() {
  cart = cart.filter(it => !it.checked);
  saveCart();
}

/** 购物车总件数 */
function cartCount() {
  return cart.reduce((sum, it) => sum + it.qty, 0);
}

/** 已勾选条目 */
function getCheckedItems() {
  return cart.filter(it => it.checked);
}

/**
 * 结算金额汇总（全整数「分」运算，规避浮点误差）
 * @param {Object} goodsMap 以商品 id 为键的商品字典
 * @returns {{count:number, fenTotal:number, total:number, original:number, saved:number, items:Array}}
 */
function sumChecked(goodsMap) {
  const items = getCheckedItems();
  let count = 0;
  let fenTotal = 0;
  let fenOriginal = 0;
  items.forEach(it => {
    const g = goodsMap[it.id];
    if (!g) return;
    count += it.qty;
    fenTotal += Math.round(g.price * 100) * it.qty;
    fenOriginal += Math.round((g.originPrice || g.price) * 100) * it.qty;
  });
  return {
    count,
    fenTotal,
    total: fenTotal / 100,
    original: fenOriginal / 100,
    saved: (fenOriginal - fenTotal) / 100,
    items
  };
}

/** 按 id 列表生成商品字典，供 sumChecked / 页面金额计算复用 */
function goodsMap(goods) {
  const map = {};
  (goods || []).forEach(g => { map[g.id] = g; });
  return map;
}

/* ---------------- 收货地址 ---------------- */
function getAddress() {
  return address;
}

function setAddress(addr) {
  address = addr;
  safeSet(ADDR_KEY, addr);
}

/* ---------------- 订单 ---------------- */
function getOrders() {
  return orders.slice();
}

function getOrderById(id) {
  return orders.find(o => o.id === id) || null;
}

/**
 * 创建订单
 * @param {Object} payload { items:[{id,name,spec,qty,price,image}], total, address, remark }
 */
function createOrder(payload) {
  const now = Date.now();
  // 时间戳后 10 位 + 4 位随机，避免同一毫秒内连续下单产生重复单号
  const rand = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  const order = {
    id: 'YK' + now.toString().slice(-10) + rand,
    createTime: now,
    status: 'unpaid',           // unpaid | paid | done
    statusText: '待付款',
    items: payload.items || [],
    total: payload.total || 0,
    freight: payload.freight || 0,
    address: payload.address || null,
    remark: payload.remark || ''
  };
  orders.unshift(order);
  safeSet(ORDER_KEY, orders);
  return order;
}

/** 模拟支付成功 */
function payOrder(id) {
  const o = getOrderById(id);
  if (o) {
    o.status = 'paid';
    o.statusText = '待发货';
    safeSet(ORDER_KEY, orders);
  }
  return o;
}

/** 模拟确认收货 */
function completeOrder(id) {
  const o = getOrderById(id);
  if (o) {
    o.status = 'done';
    o.statusText = '已完成';
    safeSet(ORDER_KEY, orders);
  }
  return o;
}

/** 订单统计（个人中心用） */
function orderStats() {
  let unpaid = 0, paid = 0, done = 0;
  orders.forEach(o => {
    if (o.status === 'unpaid') unpaid++;
    else if (o.status === 'paid') paid++;
    else done++;
  });
  return { total: orders.length, unpaid, paid, done };
}

module.exports = {
  init,
  // 购物车
  getCart, addToCart, updateQty, toggleCheck, toggleAll,
  removeItem, clearChecked, cartCount, getCheckedItems, sumChecked, goodsMap, itemKey,
  // 地址
  getAddress, setAddress,
  // 订单
  getOrders, getOrderById, createOrder, payOrder, completeOrder, orderStats
};