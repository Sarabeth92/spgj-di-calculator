import { MAX_TIP, MIN_TIP } from '../constants';

export function isValidTip(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isFinite(value) &&
    value >= MIN_TIP &&
    value <= MAX_TIP
  );
}
