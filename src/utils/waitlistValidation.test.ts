import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createWaitlistRecord,
  dedupeWaitlistEmails,
  EMAIL_PATTERN,
  formatWaitlistCsv,
  normalizeWaitlistEmail,
  validateWaitlistEmail,
  WAITLIST_LIMITS,
  WAITLIST_SOURCES,
} from './waitlistValidation';

test('normalizeWaitlistEmail trims whitespace and lowercases input', () => {
  assert.equal(normalizeWaitlistEmail('  Agent@CoastalNC.COM  '), 'agent@coastalnc.com');
});

test('validateWaitlistEmail rejects empty, malformed, and overly long emails', () => {
  assert.ok(validateWaitlistEmail(''));
  assert.ok(validateWaitlistEmail('   '));
  assert.ok(validateWaitlistEmail('not-an-email'));
  assert.ok(validateWaitlistEmail('name@domain'));
  assert.ok(validateWaitlistEmail('name@domain.c'));
  assert.ok(validateWaitlistEmail(`${'a'.repeat(WAITLIST_LIMITS.emailMax)}@b.com`));
});

test('validateWaitlistEmail accepts valid emails and matches canonical regex', () => {
  assert.equal(validateWaitlistEmail('jordan@wilmingtonhomes.com'), null);
  assert.equal(validateWaitlistEmail('  TEAM+listings@coastal.co  '), null);
  assert.equal(EMAIL_PATTERN.test('valid.user@agency.io'), true);
});

test('createWaitlistRecord generates safe Firestore document IDs and normalized fields', () => {
  const now = new Date('2026-12-28T12:00:00.000Z');
  const record = createWaitlistRecord('  Buyer@Agency.COM ', 'contact_page', now);

  assert.match(record.id, /^[a-zA-Z0-9_-]+$/);
  assert.ok(record.id.length <= 128);
  assert.equal(record.email, 'buyer@agency.com');
  assert.equal(record.source, 'contact_page');
  assert.equal(record.createdAt, now.toISOString());
  assert.ok(WAITLIST_SOURCES.includes(record.source));
});

test('dedupeWaitlistEmails keeps unique lowercased emails in order', () => {
  const unique = dedupeWaitlistEmails([
    { id: '1', email: 'Alice@Realty.com', source: 'contact_page', createdAt: '2026-12-01' },
    { id: '2', email: 'bob@realty.com', source: 'cta_banner', createdAt: '2026-12-02' },
    { id: '3', email: ' alice@realty.com ', source: 'cta_banner', createdAt: '2026-12-03' },
  ]);
  assert.deepEqual(unique, ['alice@realty.com', 'bob@realty.com']);
});

test('formatWaitlistCsv escapes quotes and neutralizes spreadsheet formula prefixes', () => {
  const csv = formatWaitlistCsv([
    {
      id: '1',
      email: '=cmd@evil.com',
      source: 'contact_page',
      createdAt: '2026-12-28T00:00:00.000Z',
    },
    {
      id: '2',
      email: 'team@harbor.com',
      source: 'cta_banner',
      createdAt: '2026-12-28T01:00:00.000Z',
    },
  ]);

  const lines = csv.split('\r\n');
  assert.equal(lines.length, 3);
  assert.equal(lines[0], '"Email","Source","Signed Up At"');
  assert.equal(lines[1], `"'=cmd@evil.com","Contact Page","2026-12-28T00:00:00.000Z"`);
  assert.equal(lines[2], '"team@harbor.com","Bottom CTA Banner","2026-12-28T01:00:00.000Z"');
});
