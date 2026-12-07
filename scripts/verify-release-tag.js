#!/usr/bin/env node
'use strict';

/*
 * 校验 release tag 与仓库内更新清单是否一致。
 *
 * 背景：Release 如果先建 tag、后提交 latest.json/changelog.json，
 * 或 tag 的 target 不是写入清单的那个提交，checkout tag 会拿到上一版清单。
 * 发版时应在清单提交完成后，把 tag 强制指到该提交，再运行本脚本。
 *
 * 用法：
 *   node scripts/verify-release-tag.js v1.15.4
 *   node scripts/verify-release-tag.js BiliFetch-Android-v1.2.1
 *   GITHUB_REF_NAME=v1.15.4 node scripts/verify-release-tag.js
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const tag = process.argv[2] || process.env.GITHUB_REF_NAME;

if (!tag) {
  console.error('用法: node scripts/verify-release-tag.js <tag>');
  process.exit(2);
}

function readJson(name) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, name), 'utf8'));
}

let expected;
let manifestName;
if (tag.startsWith('BiliFetch-Android-v')) {
  expected = tag.slice('BiliFetch-Android-v'.length);
  manifestName = 'android-latest.json';
} else if (/^v\d+\.\d+\.\d+$/.test(tag)) {
  expected = tag.slice(1);
  manifestName = 'latest.json';
} else {
  console.error(`无法识别的 tag: ${tag}`);
  process.exit(2);
}

const failures = [];
const manifest = readJson(manifestName);
if (manifest.version !== expected) {
  failures.push(`${manifestName}: version=${manifest.version}，期望 ${expected}`);
}

if (manifestName === 'latest.json') {
  let changelog;
  try {
    changelog = readJson('changelog.json');
  } catch (err) {
    failures.push(`changelog.json 读取失败: ${err.message}`);
  }
  if (changelog && changelog.current !== expected) {
    failures.push(`changelog.json: current=${changelog.current}，期望 ${expected}`);
  }
}

if (failures.length) {
  console.error(`[tag-check] ${tag} 指向的清单与版本不一致：`);
  for (const item of failures) console.error(`  - ${item}`);
  console.error('请在清单提交完成后，把 tag 指到该提交再重新发布/校验。');
  process.exit(1);
}

console.log(`[tag-check] ${tag} OK：${manifestName} 与 changelog 均为 ${expected}`);
