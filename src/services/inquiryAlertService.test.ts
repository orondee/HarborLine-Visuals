import assert from 'node:assert/strict';
import test from 'node:test';
import type { InquirySubmission } from '../types/site.ts';
import {
  buildInquiryAlertPayload,
  getValidAlertEndpoint,
  sendInquiryEmailAlert,
} from './inquiryAlertService.ts';

const SAMPLE_INQUIRY: InquirySubmission = {
  id: 'inq_test_1',
  referenceCode: 'HLV-2026-9901',
  submittedAt: '2026-12-30T16:30:00.000Z',
  fullName: 'Jordan Mercer',
  email: 'jordan@coastalbrokerage.com',
  companyName: 'Coastal Realty',
  propertyAddress: '420 Market St, Wilmington, NC',
  projectType: 'Standard 30-second reel ($80)',
  footageLink: 'https://drive.google.com/drive/folders/sample',
  projectDescription: 'Looking for a bright 30s vertical reel.',
  additionalInfo: 'Shot on iPhone 16 Pro',
  attachments: [
    {
      id: 'm1',
      name: 'living-room.mov',
      sizeBytes: 20480,
      mimeType: 'video/quicktime',
      kind: 'video',
    },
  ],
};

test('getValidAlertEndpoint defaults to the studio Formspree URL and accepts only valid HTTPS URLs', () => {
  assert.equal(getValidAlertEndpoint(), 'https://formspree.io/f/xqpbjaoe');
  assert.equal(getValidAlertEndpoint(''), null);
  assert.equal(getValidAlertEndpoint('http://formspree.io/f/abc'), null);
  assert.equal(getValidAlertEndpoint('not-a-url'), null);
  assert.equal(
    getValidAlertEndpoint('https://formspree.io/f/xyz123'),
    'https://formspree.io/f/xyz123'
  );
});

test('buildInquiryAlertPayload formats subject, reply-to, and attachment summary', () => {
  const payload = buildInquiryAlertPayload(SAMPLE_INQUIRY);
  assert.equal(
    payload._subject,
    'New HarborLine Inquiry — Standard 30-second reel ($80) (HLV-2026-9901)'
  );
  assert.equal(payload._replyto, 'jordan@coastalbrokerage.com');
  assert.equal(payload.attachments, 'living-room.mov (video, 20 KB)');
});

test('sendInquiryEmailAlert skips silently when unconfigured and posts when configured', async () => {
  let called = false;
  const skipped = await sendInquiryEmailAlert(SAMPLE_INQUIRY, {
    endpoint: '',
    fetchImpl: async () => {
      called = true;
      return new Response('{}', { status: 200 });
    },
  });
  assert.equal(skipped, false);
  assert.equal(called, false);

  let capturedUrl = '';
  let capturedBody = '';
  const sent = await sendInquiryEmailAlert(SAMPLE_INQUIRY, {
    endpoint: 'https://formspree.io/f/demo123',
    fetchImpl: async (input, init) => {
      capturedUrl = String(input);
      capturedBody = String(init?.body ?? '');
      return new Response('{}', { status: 200 });
    },
  });
  assert.equal(sent, true);
  assert.equal(capturedUrl, 'https://formspree.io/f/demo123');
  assert.ok(capturedBody.includes('HLV-2026-9901'));

  const failedSafely = await sendInquiryEmailAlert(SAMPLE_INQUIRY, {
    endpoint: 'https://formspree.io/f/demo123',
    fetchImpl: async () => {
      throw new Error('Network down');
    },
  });
  assert.equal(failedSafely, false);
});
