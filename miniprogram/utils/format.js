// utils/format.js —— 展示层格式化工具（无副作用，可安全复用）
// 集中管理散落在各页面的展示逻辑，避免多处重复实现导致不一致。

/**
 * 销量缩写：1450 → "1.4k"，842 → "842"
 * @param {number} n 销量
 * @returns {string}
 */
function salesText(n) {
  const v = Number(n) || 0;
  return v > 999 ? (v / 1000).toFixed(1) + 'k' : String(v);
}

/**
 * 时间格式化：时间戳 → "2026-12-14 23:05"
 * @param {number} ts 毫秒时间戳
 * @returns {string}
 */
function fmtTime(ts) {
  const d = new Date(ts);
  if (isNaN(d.getTime())) return '';
  const p = n => (n < 10 ? '0' + n : '' + n);
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate())
    + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
}

/**
 * 手机号脱敏：13812345678 → "138****5678"
 * @param {string} phone
 * @returns {string}
 */
function maskPhone(phone) {
  const s = String(phone || '');
  return /^1\d{10}$/.test(s) ? s.slice(0, 3) + '****' + s.slice(7) : s;
}

module.exports = { salesText, fmtTime, maskPhone };
