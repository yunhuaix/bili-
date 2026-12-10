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
  // name 不是客户端下载时使用的字段，但手工下载、镜像脚本和第三方工具
  // 会直接按 name 拼地址。清单模板跨版本复制时很容易只改 version/url，
  // 忘记改这五个文件名，所以这里一并校验。
  const expectedNames = {
    win64: `BiliFetch-v${expected}-win64.zip`,
    patch: `BiliFetch-v${expected}-patch.zip`,
    source: `BiliFetch-v${expected}-source.zip`,
    portable: `BiliFetch-${expected}-portable.zip`,
    setup: `BiliFetch-Setup-${expected}.exe`
  };
  for (const [key, expectedName] of Object.entries(expectedNames)) {
    const file = manifest.files && manifest.files[key];
    if (!file) continue;
    if (file.name !== expectedName) {
      failures.push(`${manifestName}: files.${key}.name=${file.name}，期望 ${expectedName}`);
    }
    const urlName = String(file.url || '').split('/').pop().split('?')[0];
    if (urlName && urlName !== expectedName) {
      failures.push(`${manifestName}: files.${key}.url 文件名=${urlName}，期望 ${expectedName}`);
    }
  }

  // 补丁包门禁：客户端只认 from 命中或 universal:true。
  // 1.23.7–1.24.1 的清单在模板重写时丢了 from，连续 5 个版本补丁被拒，
  // 每次都退回 219MB 完整包；这里必须把字段缺失挡在发布前。
  const patch = manifest.files && manifest.files.patch;
  if (!patch) {
    failures.push('latest.json: 缺少 files.patch');
  } else {
    const from = patch.from;
    const fromOk = Array.isArray(from) && from.length > 0
      && from.every((item) => typeof item === 'string' && /^\d+\.\d+\.\d+$/.test(item));
    if (from !== undefined && !fromOk) {
      failures.push('latest.json: files.patch.from 必须是非空版本号数组');
    }
    if (!fromOk && patch.universal !== true) {
      failures.push('latest.json: files.patch 需要非空 from 或 universal:true，否则客户端会拒绝补丁');
    }
    if (patch.universal !== undefined && patch.universal !== true) {
      failures.push('latest.json: files.patch.universal 只能写成布尔 true');
    }
  }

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
