#!/usr/bin/env node
/**
 * scripts/check.js —— 轻量语法自检脚本
 * 不依赖第三方包，用 Node 内置 vm.Script 对所有小程序 JS 做语法校验。
 * 用法：node scripts/check.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..', 'miniprogram');
let checked = 0;
let failed = 0;

function walk(dir) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(entry => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      // 跳过 node_modules 等无关目录
      if (entry.name !== 'node_modules') walk(full);
    } else if (entry.name.endsWith('.js')) {
      checked++;
      try {
        const code = fs.readFileSync(full, 'utf8');
        // 用 Script 编译一遍即可发现语法错误（不执行）
        new vm.Script(code, { filename: full });
      } catch (e) {
        failed++;
        console.error('✗ ' + full.replace(process.cwd() + '/', '') + ' -> ' + e.message);
      }
    }
  });
}

walk(ROOT);
if (failed === 0) {
  console.log('✓ 语法检查通过，共校验 ' + checked + ' 个 JS 文件');
  process.exit(0);
} else {
  console.error('✗ 发现 ' + failed + ' 个文件存在语法问题');
  process.exit(1);
}
