import { describe, expect, it } from 'vitest';
import { isValidTip } from './isValidTip';

describe('isValidTip', () => {
  it.each([0, 10, 15, 20, 25.5, 50, 100])(
    'accepts the valid percentage %s',
    (value) => {
      expect(isValidTip(value)).toBe(true);
    },
  );

  it.each([-1, 101, NaN, Infinity, -Infinity, '20', null, undefined])(
    'rejects the invalid value %s',
    (value) => {
      expect(isValidTip(value)).toBe(false);
    },
  );
});
