import { describe, expect, it } from 'vitest';
import { formatCurrency } from './formatCurrency';

describe('formatCurrency', () => {
  it('formats an integer amount in euros', () => {
    expect(formatCurrency(30)).toBe('30,00\u00a0€');
  });

  it('formats a decimal amount in euros', () => {
    expect(formatCurrency(12.5)).toBe('12,50\u00a0€');
  });

  it('formats a zero amount in euros', () => {
    expect(formatCurrency(0)).toBe('0,00\u00a0€');
  });
});
