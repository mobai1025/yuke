// utils/data.js —— 商品数据源与工具函数
// 说明：当前为本地 mock 数据。对接真实后端时，只需把 GOODS / CATEGORIES 的
// 来源替换为 wx.request 的返回值即可（详见教程「六、数据对接」章节）。

const CATEGORIES = [
  { id: 'all', name: '全部' },
  { id: 'digital', name: '数码办公' },
  { id: 'coffee', name: '咖啡茶饮' },
  { id: 'home', name: '家居日用' },
  { id: 'paper', name: '文创纸品' }
];

const GOODS = [
  {
    id: 'g1',
    name: '极简机械键盘 68 键',
    subtitle: '铝合金机身 · 静音轴 · 三模连接',
    category: 'digital',
    price: 899,
    originPrice: 1099,
    sales: 1284,
    stock: 62,
    image: 'https://picsum.photos/seed/yuke-goods-kb/800/800',
    images: [
      'https://picsum.photos/seed/yuke-goods-kb/900/900',
      'https://picsum.photos/seed/yuke-goods-kb-2/900/900',
      'https://picsum.photos/seed/yuke-goods-kb-3/900/900'
    ],
    tags: ['精选', '包邮'],
    specName: '轴体',
    specOptions: ['静音红轴', '茶轴', '青轴'],
    desc: 'CNC 一体成型铝合金外壳，Gasket 结构填充，长时间敲击依旧沉稳。支持蓝牙 / 2.4G / 有线三模，可同时连接三台设备。',
    features: ['Gasket 结构 · 手感柔和', '三模连接 · 全键无冲', '3000mAh · 续航 90 天', 'PBT 键帽 · 耐磨不油']
  },
  {
    id: 'g2',
    name: '冷萃咖啡礼盒',
    subtitle: '6 支装 · 浅烘果香 · 冷萃即饮',
    category: 'coffee',
    price: 168,
    originPrice: 198,
    sales: 3562,
    stock: 210,
    image: 'https://picsum.photos/seed/yuke-goods-coffee/800/800',
    images: [
      'https://picsum.photos/seed/yuke-goods-coffee/900/900',
      'https://picsum.photos/seed/yuke-goods-coffee-2/900/900'
    ],
    tags: ['新品'],
    specName: '口味',
    specOptions: ['果香拼配', '坚果醇香', '花香单品'],
    desc: '低温慢萃 18 小时，酸质明亮、尾韵干净。氮气锁鲜瓶装，开盖即饮，亦可加冰或兑牛奶。',
    features: ['云南 + 埃塞拼配', '氮气锁鲜 30 天', '零糖零添加', '6 支礼盒装']
  },
  {
    id: 'g3',
    name: '阳极氧化铝笔筒',
    subtitle: '一体成型 · 哑光喷砂',
    category: 'home',
    price: 129,
    originPrice: 159,
    sales: 842,
    stock: 156,
    image: 'https://picsum.photos/seed/yuke-goods-holder/800/800',
    images: [
      'https://picsum.photos/seed/yuke-goods-holder/900/900',
      'https://picsum.photos/seed/yuke-goods-holder-2/900/900'
    ],
    tags: ['包邮'],
    specName: '颜色',
    specOptions: ['深空灰', '月光银'],
    desc: '整块铝材车削成型，底部植绒防刮。哑光喷砂表面不易留指纹，桌面视觉重量刚刚好。',
    features: ['6061 铝合金', '底部植绒防刮', '哑光喷砂工艺', '直径 72mm']
  },
  {
    id: 'g4',
    name: '真皮笔记本 A5',
    subtitle: '头层牛皮 · 100g 米白纸',
    category: 'paper',
    price: 199,
    originPrice: 249,
    sales: 623,
    stock: 88,
    image: 'https://picsum.photos/seed/yuke-goods-note/800/800',
    images: [
      'https://picsum.photos/seed/yuke-goods-note/900/900',
      'https://picsum.photos/seed/yuke-goods-note-2/900/900'
    ],
    tags: ['手作'],
    specName: '内页',
    specOptions: ['空白', '横线', '点阵'],
    desc: '意大利植鞣革封皮，随时间氧化出独有色泽。100g 米白纸顺滑不洇墨，180° 摊平书写。',
    features: ['植鞣头层牛皮', '100g 米白纸', '180° 平摊装订', '192 页']
  },
  {
    id: 'g5',
    name: '降噪蓝牙耳机',
    subtitle: '-42dB 主动降噪 · 空间音频',
    category: 'digital',
    price: 1299,
    originPrice: 1499,
    sales: 2140,
    stock: 45,
    image: 'https://picsum.photos/seed/yuke-goods-ear/800/800',
    images: [
      'https://picsum.photos/seed/yuke-goods-ear/900/900',
      'https://picsum.photos/seed/yuke-goods-ear-2/900/900',
      'https://picsum.photos/seed/yuke-goods-ear-3/900/900'
    ],
    tags: ['旗舰', '热销'],
    specName: '配色',
    specOptions: ['砚黑', '月岩灰'],
    desc: '双馈降噪架构，通勤地铁可压低约 42dB 环境噪声。支持空间音频与佩戴检测，摘下自动暂停。',
    features: ['-42dB 主动降噪', '空间音频', '单次 9 小时续航', 'IPX5 防水']
  },
  {
    id: 'g6',
    name: '陶瓷手冲滤杯',
    subtitle: '螺旋导流 · 96 度角',
    category: 'coffee',
    price: 249,
    originPrice: 289,
    sales: 1195,
    stock: 130,
    image: 'https://picsum.photos/seed/yuke-goods-dripper/800/800',
    images: [
      'https://picsum.photos/seed/yuke-goods-dripper/900/900',
      'https://picsum.photos/seed/yuke-goods-dripper-2/900/900'
    ],
    tags: ['手作'],
    specName: '容量',
    specOptions: ['1-2 人份', '2-4 人份'],
    desc: '高温烧制陶瓷杯体，导热稳定、萃取更均匀。螺旋肋骨设计保证滤纸贴合，避免闷煮。',
    features: ['景德镇陶瓷', '96° 锥形角', '螺旋导流肋骨', '可配同色分享壶']
  },
  {
    id: 'g7',
    name: '桌面无线充电板',
    subtitle: '磁吸对位 · 15W 快充',
    category: 'digital',
    price: 329,
    originPrice: 399,
    sales: 976,
    stock: 174,
    image: 'https://picsum.photos/seed/yuke-goods-charge/800/800',
    images: [
      'https://picsum.photos/seed/yuke-goods-charge/900/900',
      'https://picsum.photos/seed/yuke-goods-charge-2/900/900'
    ],
    tags: ['新品', '包邮'],
    specName: '接口',
    specOptions: ['Type-C', '双口套装'],
    desc: '磁吸自动对位，横竖屏都能充。表面硅胶防滑、底部配重设计，单手拿放不移位。',
    features: ['15W 磁吸快充', '铝合金背板', '硅胶防滑面', '温控保护']
  },
  {
    id: 'g8',
    name: '黄铜书签套装',
    subtitle: '四枚入 · 蚀刻工艺',
    category: 'paper',
    price: 89,
    originPrice: 119,
    sales: 1450,
    stock: 260,
    image: 'https://picsum.photos/seed/yuke-goods-mark/800/800',
    images: [
      'https://picsum.photos/seed/yuke-goods-mark/900/900',
      'https://picsum.photos/seed/yuke-goods-mark-2/900/900'
    ],
    tags: ['礼盒'],
    specName: '图案',
    specOptions: ['几何四式', '星辰四式'],
    desc: '0.8mm 黄铜片蚀刻成型，边缘倒角不伤纸。使用越久氧化包浆越有味道，适合长期主义读者。',
    features: ['0.8mm 黄铜', '蚀刻 + 手工抛光', '倒角不伤纸页', '牛皮纸礼盒装']
  }
];

/** 金额格式化：899 → "899.00"（以元为单位，展示用） */
function money(v) {
  const n = Number(v) || 0;
  return n.toFixed(2);
}

/** 金额分拆：899.5 → { int: '899', dec: '.50' } */
function splitMoney(v) {
  const s = money(v);
  const i = s.indexOf('.');
  return { int: s.slice(0, i), dec: s.slice(i) };
}

/** 金额计算（以「分」为单位规避浮点误差） */
function yuanToFen(v) {
  return Math.round(Number(v) * 100);
}
function fenToYuan(fen) {
  return Math.round(fen) / 100;
}

/** 按 id 取商品 */
function getGoodsById(id) {
  return GOODS.find(g => g.id === id) || null;
}

/** 按分类筛选（支持关键字搜索） */
function queryGoods(categoryId, keyword) {
  const kw = (keyword || '').trim().toLowerCase();
  return GOODS.filter(g => {
    const okCat = !categoryId || categoryId === 'all' || g.category === categoryId;
    const okKw = !kw
      || g.name.toLowerCase().indexOf(kw) > -1
      || (g.subtitle || '').toLowerCase().indexOf(kw) > -1;
    return okCat && okKw;
  });
}

/** 售价区间（首页展示用） */
function priceRange() {
  const list = GOODS.map(g => g.price);
  return { min: Math.min.apply(null, list), max: Math.max.apply(null, list) };
}

module.exports = {
  CATEGORIES,
  GOODS,
  money,
  splitMoney,
  yuanToFen,
  fenToYuan,
  getGoodsById,
  queryGoods,
  priceRange
};