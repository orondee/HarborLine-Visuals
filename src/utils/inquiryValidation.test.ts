import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInquiryRecord,
  hasValidationErrors,
  validateInquiry,
} from './inquiryValidation';

test('validateInquiry catches missing required fields and invalid email', () => {
  const emptyErrors = validateInquiry({
    fullName: '   ',
    email: '',
    companyName: '',
    projectType: '',
    projectDescription: '',
    additionalInfo: '',
  });
  assert.equal(hasValidationErrors(emptyErrors), true);
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.projectType);
  assert.ok(emptyErrors.projectDescription);

  const badEmailErrors = validateInquiry({
    fullName: 'Elena Vance',
    email: 'not-an-email',
    companyName: 'Coastal Realty',
    projectType: 'Luxury Real Estate Video Editing',
    projectDescription: 'Looking to edit a 6K twilight walkthrough for a waterfront home.',
    additionalInfo: '',
  });
  assert.equal(hasValidationErrors(badEmailErrors), true);
  assert.ok(badEmailErrors.email);
  assert.equal(badEmailErrors.fullName, undefined);
});

test('validateInquiry accepts valid complete inquiry data', () => {
  const errors = validateInquiry({
    fullName: 'Marcus Reid',
    email: 'marcus@pacificbrokerage.com',
    companyName: 'Pacific Brokerage Group',
    projectType: 'Social Media Property Reels',
    projectDescription: 'We need three vertical Reels edited from our upcoming penthouse shoot.',
    additionalInfo: 'Footage will be uploaded via Frame.io on Friday.',
  });
  assert.equal(hasValidationErrors(errors), false);
});

test('createInquiryRecord trims inputs and formats reference code cleanly', () => {
  const fixedDate = new Date('2026-12-14T20:00:00.000Z');
  const record = createInquiryRecord(
    {
      fullName: '  Claire Bennett  ',
      email: ' claire@harborrealty.com ',
      companyName: ' Harbor Realty ',
      projectType: 'Luxury Real Estate Video Editing',
      projectDescription: '  Full 4K walkthrough edit with drone aerials and twilight color grade.  ',
      additionalInfo: '  Needed within 72 hours.  ',
    },
    fixedDate
  );

  assert.equal(record.fullName, 'Claire Bennett');
  assert.equal(record.email, 'claire@harborrealty.com');
  assert.equal(record.companyName, 'Harbor Realty');
  assert.match(record.referenceCode, /^HLV-2026-\d{4}$/);
  assert.equal(record.submittedAt, fixedDate.toISOString());
});
