import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildPaymentRequestMailto,
  getStripePaymentUrl,
  PAYMENT_STEPS,
  STRIPE_PAYMENT_LINKS,
} from './payments.ts';

test('getStripePaymentUrl returns valid Stripe URLs and null for blank or invalid links', () => {
  assert.equal(getStripePaymentUrl('Nonexistent Package'), null);
  assert.equal(
    getStripePaymentUrl('First-Time Customer Special ($60)'),
    'https://buy.stripe.com/14A5kFd1Wejc8r8fnt9R602'
  );
  assert.equal(
    getStripePaymentUrl('3-Reel Bundle ($220)'),
    'https://buy.stripe.com/00w28te604IC4aS6QX9R606'
  );
  assert.equal(
    getStripePaymentUrl('Standard 30-second reel ($80)'),
    'https://buy.stripe.com/6oU9AVfa43Ey22K4IP9R605'
  );
  assert.equal(
    getStripePaymentUrl('Day-to-night transformation (+$25 add-on)'),
    'https://buy.stripe.com/bJe6oJd1W6QKdLs6QX9R601'
  );
  assert.equal(
    getStripePaymentUrl('Luxury coastal property reel ($120)'),
    'https://buy.stripe.com/4gM4gB1je4ICazgdfl9R603'
  );
  assert.equal(
    getStripePaymentUrl('5-Reel Bundle ($350)'),
    'https://buy.stripe.com/fZudRb0faa2WfTAa399R604'
  );
  assert.equal(
    getStripePaymentUrl('Branded and unbranded versions ($90)'),
    'https://buy.stripe.com/9B69AV9PKfngazg8Z59R600'
  );

  const tempKey = '__test_validation__';
  try {
    STRIPE_PAYMENT_LINKS[tempKey] = '';
    assert.equal(getStripePaymentUrl(tempKey), null);

    STRIPE_PAYMENT_LINKS[tempKey] = 'http://buy.stripe.com/insecure';
    assert.equal(getStripePaymentUrl(tempKey), null);

    STRIPE_PAYMENT_LINKS[tempKey] = 'https://example.com/pay';
    assert.equal(getStripePaymentUrl(tempKey), null);

    STRIPE_PAYMENT_LINKS[tempKey] = 'https://buy.stripe.com/abc123def456';
    assert.equal(getStripePaymentUrl(tempKey), 'https://buy.stripe.com/abc123def456');
  } finally {
    delete STRIPE_PAYMENT_LINKS[tempKey];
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
