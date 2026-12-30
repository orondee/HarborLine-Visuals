import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildPaymentRequestMailto,
  getStripePaymentUrl,
  PAYMENT_STEPS,
  STRIPE_PAYMENT_LINKS,
} from './payments.ts';

test('getStripePaymentUrl returns null for blank or invalid links', () => {
  assert.equal(getStripePaymentUrl('Nonexistent Package'), null);
  assert.equal(getStripePaymentUrl('First-Time Customer Special ($60)'), null);

  const original = STRIPE_PAYMENT_LINKS['First-Time Customer Special ($60)'];
  try {
    STRIPE_PAYMENT_LINKS['First-Time Customer Special ($60)'] = 'http://buy.stripe.com/insecure';
    assert.equal(getStripePaymentUrl('First-Time Customer Special ($60)'), null);

    STRIPE_PAYMENT_LINKS['First-Time Customer Special ($60)'] = 'https://example.com/pay';
    assert.equal(getStripePaymentUrl('First-Time Customer Special ($60)'), null);

    STRIPE_PAYMENT_LINKS['First-Time Customer Special ($60)'] =
      'https://buy.stripe.com/abc123def456';
    assert.equal(
      getStripePaymentUrl('First-Time Customer Special ($60)'),
      'https://buy.stripe.com/abc123def456'
    );
  } finally {
    STRIPE_PAYMENT_LINKS['First-Time Customer Special ($60)'] = original;
  }
});

test('PAYMENT_STEPS provides a clear 3-step checkout guide', () => {
  assert.equal(PAYMENT_STEPS.length, 3);
  assert.deepEqual(
    PAYMENT_STEPS.map((s) => s.step),
    ['01', '02', '03']
  );
});

test('buildPaymentRequestMailto includes package name and optional reference code', () => {
  const withoutRef = buildPaymentRequestMailto('Standard 30-second reel ($80)');
  assert.ok(withoutRef.startsWith('mailto:harborlinevisuals@gmail.com?'));
  assert.ok(withoutRef.includes(encodeURIComponent('Standard 30-second reel ($80)')));

  const withRef = buildPaymentRequestMailto('3-Reel Bundle ($220)', 'HLV-2027-1042');
  assert.ok(withRef.includes('HLV-2027-1042'));
  assert.ok(withRef.includes(encodeURIComponent('3-Reel Bundle ($220)')));
});
