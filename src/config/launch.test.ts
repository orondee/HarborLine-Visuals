import test from 'node:test';
import assert from 'node:assert/strict';
import { INQUIRIES_OPEN, LAUNCH_DATE_LABEL } from './launch';

test('launch configuration sets January 1, 2027 and pauses inquiries prior to launch', () => {
  assert.equal(LAUNCH_DATE_LABEL, 'January 1, 2027');
  assert.equal(INQUIRIES_OPEN, false);
});
