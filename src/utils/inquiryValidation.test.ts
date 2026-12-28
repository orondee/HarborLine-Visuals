import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyMediaFile,
  createInquiryRecord,
  formatFileSize,
  hasValidationErrors,
  MAX_ATTACHMENTS,
  MAX_IMAGE_SIZE_BYTES,
  MAX_VIDEO_SIZE_BYTES,
  toAttachmentMeta,
  validateInquiry,
  validateMediaFiles,
} from './inquiryValidation';

test('validateInquiry catches missing required fields, invalid email, and bad footageLink URL', () => {
  const emptyErrors = validateInquiry({
    fullName: '   ',
    email: '',
    companyName: '',
    propertyAddress: '',
    projectType: '',
    footageLink: '',
    projectDescription: '',
    additionalInfo: '',
  });
  assert.equal(hasValidationErrors(emptyErrors), true);
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.projectType);
  assert.ok(emptyErrors.projectDescription);

  const badInputs = validateInquiry({
    fullName: 'Elena Vance',
    email: 'not-an-email',
    companyName: 'Coastal Realty',
    propertyAddress: '100 Coast Hwy',
    projectType: 'Luxury Real Estate Video Editing',
    footageLink: 'javascript:alert(1)',
    projectDescription: 'Looking to edit a twilight walkthrough for a waterfront home.',
    additionalInfo: '',
  });
  assert.equal(hasValidationErrors(badInputs), true);
  assert.ok(badInputs.email);
  assert.ok(badInputs.footageLink);
  assert.equal(badInputs.fullName, undefined);
});

test('validateInquiry accepts valid complete inquiry data including https footageLink', () => {
  const errors = validateInquiry({
    fullName: 'Marcus Reid',
    email: 'marcus@pacificbrokerage.com',
    companyName: 'Pacific Brokerage Group',
    propertyAddress: '842 Bluff View Rd, Malibu, CA',
    projectType: 'Social Media Property Reels',
    footageLink: 'https://www.dropbox.com/sh/abc123/harborline',
    projectDescription: 'We need three vertical Reels edited from our upcoming penthouse shoot.',
    additionalInfo: 'Shot on phone and mirrorless camera.',
  });
  assert.equal(hasValidationErrors(errors), false);
});

test('createInquiryRecord trims inputs, formats reference code, initializes status new, and stores attachment metadata', () => {
  const fixedDate = new Date('2026-12-14T20:00:00.000Z');
  const attachments = [
    toAttachmentMeta({ name: 'twilight.jpg', type: 'image/jpeg', size: 2_400_000 }, 'att_1'),
    toAttachmentMeta({ name: 'walkthrough.mp4', type: 'video/mp4', size: 14_200_000 }, 'att_2'),
  ];
  const record = createInquiryRecord(
    {
      fullName: '  Claire Bennett  ',
      email: ' claire@harborrealty.com ',
      companyName: ' Harbor Realty ',
      propertyAddress: ' 12 Ocean Ave ',
      projectType: 'Luxury Real Estate Video Editing',
      footageLink: ' https://drive.google.com/drive/folders/xyz ',
      projectDescription: '  Full walkthrough edit with drone aerials and twilight color grade.  ',
      additionalInfo: '  Needed within 72 hours.  ',
    },
    fixedDate,
    attachments
  );

  assert.equal(record.fullName, 'Claire Bennett');
  assert.equal(record.email, 'claire@harborrealty.com');
  assert.equal(record.companyName, 'Harbor Realty');
  assert.equal(record.propertyAddress, '12 Ocean Ave');
  assert.equal(record.footageLink, 'https://drive.google.com/drive/folders/xyz');
  assert.equal(record.status, 'new');
  assert.equal(record.studioNotes, '');
  assert.match(record.referenceCode, /^HLV-2026-\d{4}$/);
  assert.equal(record.submittedAt, fixedDate.toISOString());
  assert.equal(record.attachments?.length, 2);
  assert.equal(record.attachments?.[0].kind, 'image');
  assert.equal(record.attachments?.[1].kind, 'video');
});

test('classifyMediaFile handles MIME types, extension fallbacks, and unsupported files', () => {
  assert.equal(classifyMediaFile({ name: 'hero.png', type: 'image/png' }), 'image');
  assert.equal(classifyMediaFile({ name: 'clip.mp4', type: 'video/mp4' }), 'video');
  assert.equal(classifyMediaFile({ name: 'phone-shot.HEIC', type: '' }), 'image');
  assert.equal(classifyMediaFile({ name: 'drone-raw.MOV', type: '' }), 'video');
  assert.equal(classifyMediaFile({ name: 'brief.pdf', type: 'application/pdf' }), null);
  assert.equal(classifyMediaFile({ name: 'notes.txt', type: 'text/plain' }), null);
  assert.equal(classifyMediaFile({ name: 'script.exe', type: 'application/octet-stream' }), null);
});

test('formatFileSize produces readable human sizes', () => {
  assert.equal(formatFileSize(0), '0 B');
  assert.equal(formatFileSize(512), '512 B');
  assert.equal(formatFileSize(4096), '4.0 KB');
  assert.equal(formatFileSize(256 * 1024), '256 KB');
  assert.equal(formatFileSize(2.5 * 1024 * 1024), '2.5 MB');
  assert.equal(formatFileSize(14 * 1024 * 1024), '14 MB');
  assert.equal(formatFileSize(1.25 * 1024 * 1024 * 1024), '1.25 GB');
});

test('validateMediaFiles accepts valid media and rejects unsupported, oversized, and extra files', () => {
  const result = validateMediaFiles(
    [
      { name: 'kitchen.jpg', type: 'image/jpeg', size: 1_500_000 },
      { name: 'drone.mp4', type: 'video/mp4', size: 40_000_000 },
      { name: 'notes.txt', type: 'text/plain', size: 1200 },
      { name: 'huge.png', type: 'image/png', size: MAX_IMAGE_SIZE_BYTES + 1 },
      { name: 'massive.mov', type: 'video/quicktime', size: MAX_VIDEO_SIZE_BYTES + 1 },
    ],
    0
  );

  assert.deepEqual(result.acceptedIndices, [0, 1]);
  assert.equal(result.errors.length, 3);
  assert.match(result.errors[0], /notes\.txt/);
  assert.match(result.errors[1], /25 MB/);
  assert.match(result.errors[2], /250 MB/);

  const capResult = validateMediaFiles(
    [
      { name: 'a.jpg', type: 'image/jpeg', size: 500_000 },
      { name: 'b.jpg', type: 'image/jpeg', size: 500_000 },
    ],
    MAX_ATTACHMENTS - 1
  );
  assert.deepEqual(capResult.acceptedIndices, [0]);
  assert.equal(capResult.errors.length, 1);
  assert.match(capResult.errors[0], /up to 25 files/);
});
