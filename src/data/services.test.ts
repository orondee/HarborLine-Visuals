import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getPackageDetail,
  PACKAGE_DETAILS,
  PRICING_INDIVIDUAL_SERVICES,
  PROJECT_TYPE_OPTIONS,
} from './services.ts';

test('every project type option has a complete package detail entry', () => {
  for (const option of PROJECT_TYPE_OPTIONS) {
    const detail = getPackageDetail(option);
    assert.ok(detail, `Missing package detail for: ${option}`);
    assert.ok(detail.title.trim().length > 0, `Empty title for: ${option}`);
    assert.ok(detail.priceLabel.trim().length > 0, `Empty priceLabel for: ${option}`);
    assert.ok(detail.length.trim().length > 0, `Empty length for: ${option}`);
    assert.ok(detail.format.trim().length > 0, `Empty format for: ${option}`);
    assert.equal(detail.turnaround, '24–72 hours', `Unexpected turnaround for: ${option}`);
    assert.ok(detail.summary.trim().length > 10, `Short summary for: ${option}`);
    assert.ok(
      detail.components.length >= 3,
      `Expected at least 3 included components for: ${option}`
    );
  }
});

test('individual pricing services map cleanly to concise package summaries', () => {
  for (const svc of PRICING_INDIVIDUAL_SERVICES) {
    const detail = PACKAGE_DETAILS[svc.projectTypeValue];
    assert.ok(detail, `Missing package detail for individual service: ${svc.name}`);
    assert.equal(detail.components.length, 4);
  }
  assert.equal(
    PACKAGE_DETAILS['Standard 30-second reel ($80)'].length,
    '30 sec'
  );
  assert.equal(
    PACKAGE_DETAILS['Branded and unbranded versions ($90)'].length,
    '30 sec (×2 files)'
  );
  assert.equal(PACKAGE_DETAILS['3-Reel Bundle ($220)'].quantityLabel, '3 Reels');
  assert.equal(PACKAGE_DETAILS['5-Reel Bundle ($350)'].quantityLabel, '5 Reels');
  assert.ok(PACKAGE_DETAILS['3-Reel Bundle ($220)'].components.length >= 5);
  assert.ok(PACKAGE_DETAILS['5-Reel Bundle ($350)'].components.length >= 5);
});

test('getPackageDetail returns undefined for unknown values', () => {
  assert.equal(getPackageDetail('Nonexistent Package'), undefined);
});
