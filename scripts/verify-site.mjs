import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildEstimateWhatsAppMessage,
  buildQuickOrderWhatsAppMessage,
  estimateMoveCost,
  validateSaudiPhoneInput,
} from '../src/utils/estimator.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

function walkFiles(dirPath, extensions) {
  const results = [];
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, extensions));
    } else if (extensions.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

console.log('1) Checking local image assets...');
const expectedAssets = [
  { file: 'src/assets/images/hero-moving-truck.jpg', minBytes: 15000, type: 'jpg' },
  { file: 'src/assets/images/fragile-packing.jpg', minBytes: 15000, type: 'jpg' },
  { file: 'src/assets/images/truck-loading.svg', minBytes: 2000, type: 'svg' },
  { file: 'src/assets/images/intercity-delivery.svg', minBytes: 2000, type: 'svg' },
];

for (const asset of expectedAssets) {
  const fullPath = path.join(ROOT_DIR, asset.file);
  assert.ok(fs.existsSync(fullPath), `Missing required asset: ${asset.file}`);
  const stat = fs.statSync(fullPath);
  assert.ok(
    stat.size >= asset.minBytes,
    `Asset ${asset.file} is too small (${stat.size} bytes < ${asset.minBytes})`
  );
  if (asset.type === 'svg') {
    const content = fs.readFileSync(fullPath, 'utf8');
    assert.ok(content.includes('<svg') && content.includes('</svg>'), `Invalid SVG: ${asset.file}`);
  }
}

console.log('2) Auditing contact info, zero fake phone numbers, and zero external image URLs...');
const filesToAudit = [
  path.join(ROOT_DIR, 'index.html'),
  ...walkFiles(path.join(ROOT_DIR, 'src'), ['.ts', '.tsx', '.css']),
];

let foundTelUrl = false;
let foundWaUrl = false;

for (const filePath of filesToAudit) {
  const content = fs.readFileSync(filePath, 'utf8');
  const relPath = path.relative(ROOT_DIR, filePath);

  if (content.includes('tel:+966507430284')) foundTelUrl = true;
  if (content.includes('https://wa.me/966507430284')) foundWaUrl = true;

  // Reject any unauthorized Saudi mobile number patterns
  const localMatches = content.match(/\b05\d{8}\b/g) ?? [];
  for (const match of localMatches) {
    assert.equal(
      match,
      '0507430284',
      `Unauthorized phone number "${match}" found in ${relPath}`
    );
  }

  const intlMatches = content.match(/9665\d{8}/g) ?? [];
  for (const match of intlMatches) {
    assert.equal(
      match,
      '966507430284',
      `Unauthorized international phone number "${match}" found in ${relPath}`
    );
  }

  // Reject external image URLs in markup or imports
  assert.ok(
    !/<img[^>]+src=["']https?:\/\//i.test(content),
    `External image URL detected in <img> tag inside ${relPath}`
  );
}

assert.ok(foundTelUrl, 'Missing required tel:+966507430284 link');
assert.ok(foundWaUrl, 'Missing required https://wa.me/966507430284 link');

console.log('3) Checking SEO metadata in index.html...');
const indexHtml = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
assert.ok(indexHtml.includes('lang="ar"'), 'index.html missing lang="ar"');
assert.ok(indexHtml.includes('dir="rtl"'), 'index.html missing dir="rtl"');
assert.ok(indexHtml.includes('<title>') && indexHtml.includes('أبو الخير'), 'index.html title invalid');
assert.ok(indexHtml.includes('name="description"'), 'index.html missing meta description');
assert.ok(indexHtml.includes('name="keywords"'), 'index.html missing meta keywords');
assert.ok(indexHtml.includes('application/ld+json'), 'index.html missing JSON-LD schema');

console.log('4) Running estimator & WhatsApp message unit tests...');
const intraBase = estimateMoveCost({
  size: 'apartment',
  scope: 'intra_city',
  addons: [],
});
assert.ok(intraBase.minSar > 0 && intraBase.maxSar > intraBase.minSar, 'Invalid intra-city estimate');

const intraWithAddons = estimateMoveCost({
  size: 'apartment',
  scope: 'intra_city',
  addons: ['disassembly', 'packing'],
});
assert.ok(
  intraWithAddons.minSar > intraBase.minSar && intraWithAddons.maxSar > intraBase.maxSar,
  'Addons should increase estimate range'
);

const interCityLong = estimateMoveCost({
  size: 'villa',
  scope: 'inter_city',
  distanceTier: 'long',
  fromCityName: 'الرياض',
  toCityName: 'جدة',
  addons: ['packing'],
});
assert.ok(
  interCityLong.minSar > intraWithAddons.minSar,
  'Inter-city villa estimate should exceed intra-city apartment'
);

const estimateWaMsg = buildEstimateWhatsAppMessage(
  {
    size: 'villa',
    scope: 'inter_city',
    distanceTier: 'long',
    fromCityName: 'الرياض',
    toCityName: 'جدة',
    addons: ['packing'],
  },
  interCityLong
);
assert.ok(estimateWaMsg.includes('أبو الخير'), 'Estimate WhatsApp message must mention أبو الخير');
assert.ok(estimateWaMsg.includes('الرياض') && estimateWaMsg.includes('جدة'), 'Estimate WhatsApp message must include cities');

const orderWaMsg = buildQuickOrderWhatsAppMessage({
  customerName: 'سعد العتيبي',
  customerPhone: '0507430284',
  fromLocation: 'بريدة',
  toLocation: 'الرياض',
  furnitureType: 'شقة سكنية كاملة',
  notes: 'الدور الثاني',
});
assert.ok(orderWaMsg.includes('سعد العتيبي') && orderWaMsg.includes('بريدة') && orderWaMsg.includes('الرياض'));

assert.equal(validateSaudiPhoneInput('0507430284'), true);
assert.equal(validateSaudiPhoneInput('٠٥٠٧٤٣٠٢٨٤'), true);
assert.equal(validateSaudiPhoneInput('+966 50 743 0284'), true);
assert.equal(validateSaudiPhoneInput('12345'), false);
assert.equal(validateSaudiPhoneInput(''), false);

console.log('ALL VERIFICATION CHECKS PASSED (100%).');
