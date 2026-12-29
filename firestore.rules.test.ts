import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  EMAIL_PATTERN,
  INQUIRY_STATUSES,
  MAX_ATTACHMENTS,
  OPTIONAL_URL_PATTERN,
  REFERENCE_CODE_PATTERN,
} from './src/utils/inquiryValidation';
import { WAITLIST_SOURCES } from './src/utils/waitlistValidation';

const rulesPath = path.resolve(process.cwd(), 'firestore.rules');
const blueprintPath = path.resolve(process.cwd(), 'firebase-blueprint.json');
const rulesText = fs.readFileSync(rulesPath, 'utf8');
const blueprint = JSON.parse(fs.readFileSync(blueprintPath, 'utf8'));

test('firestore.rules enforces default-deny safety net and covers all blueprint collections', () => {
  assert.match(rulesText, /rules_version\s*=\s*'2';/);
  assert.match(rulesText, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;/);

  const paths = Object.keys(blueprint.firestore);
  assert.ok(paths.includes('/inquiries/{inquiryId}'));
  assert.ok(paths.includes('/launch_signups/{signupId}'));
  assert.ok(paths.includes('/admins/{adminId}'));
  assert.match(rulesText, /match \/inquiries\/\{inquiryId\}/);
  assert.match(rulesText, /match \/launch_signups\/\{signupId\}/);
  assert.match(rulesText, /match \/admins\/\{adminId\}/);
});

test('Dirty Dozen rule guards are present in firestore.rules', () => {
  // #1/#2/#3 PII isolation + email_verified check
  assert.match(rulesText, /request\.auth\.token\.email_verified == true/);
  assert.match(rulesText, /allow get: if isAdmin\(\) && isValidId\(inquiryId\);/);
  assert.match(rulesText, /allow list: if isAdmin\(\);/);

  // #4 strict keys (hasAll + hasOnly)
  assert.match(rulesText, /data\.keys\(\)\.hasAll\(/);
  assert.match(rulesText, /data\.keys\(\)\.hasOnly\(/);

  // #5/#6 forced status 'new' and empty studioNotes on create
  assert.match(rulesText, /incoming\(\)\.status == 'new'/);
  assert.match(rulesText, /incoming\(\)\.studioNotes == ''/);

  // #7 server timestamps on create and update
  assert.match(rulesText, /incoming\(\)\.createdAt == request\.time/);
  assert.match(rulesText, /incoming\(\)\.updatedAt == request\.time/);

  // #8 ID poisoning guard
  assert.match(rulesText, /function isValidId\(id\)/);
  assert.match(rulesText, /id\.size\(\) <= 128/);

  // #9 optional URL validation rejects javascript: scheme
  assert.equal(OPTIONAL_URL_PATTERN.test('javascript:alert(1)'), false);
  assert.equal(OPTIONAL_URL_PATTERN.test('https://drive.google.com/abc'), true);

  // #10 bounded attachments array matches client constant
  assert.equal(MAX_ATTACHMENTS, 25);
  assert.match(rulesText, /list\.size\(\) <= 25/);

  // #11 update action-based affectedKeys + immutability
  assert.match(
    rulesText,
    /incoming\(\)\.diff\(existing\(\)\)\.affectedKeys\(\)\.hasOnly\(\['status', 'studioNotes', 'updatedAt'\]\)/
  );
  assert.match(rulesText, /incoming\(\)\.createdAt == existing\(\)\.createdAt/);

  // #12 admins collection denies all client writes
  assert.match(rulesText, /allow list, create, update, delete: if false;/);

  // #13 launch_signups enforces strict schema, admin-only reads/deletes, and denies updates
  assert.match(rulesText, /function isValidLaunchSignup\(data\)/);
  assert.match(rulesText, /allow get: if isAdmin\(\) && isValidId\(signupId\);/);
  assert.match(rulesText, /allow update: if false;/);
  assert.match(rulesText, /allow delete: if isAdmin\(\) && isValidId\(signupId\);/);
});

test('validation regexes and status enums stay synchronized with firebase-blueprint.json', () => {
  const props = blueprint.entities.Inquiry.properties;
  assert.equal(props.referenceCode.pattern, REFERENCE_CODE_PATTERN.source);
  assert.equal(props.email.pattern, EMAIL_PATTERN.source);
  assert.deepEqual(props.status.enum, [...INQUIRY_STATUSES]);

  const signupProps = blueprint.entities.LaunchSignup.properties;
  assert.equal(signupProps.email.pattern, EMAIL_PATTERN.source);
  assert.deepEqual(signupProps.source.enum, [...WAITLIST_SOURCES]);
});
