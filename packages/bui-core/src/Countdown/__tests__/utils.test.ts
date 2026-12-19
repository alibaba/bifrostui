import { formatCountdown } from '../utils';

describe('formatCountdown', () => {
  it('does not truncate values wider than the format token', () => {
    const hundredDays = 100 * 24 * 60 * 60 * 1000;
    expect(formatCountdown(hundredDays, 'DD天').timeStr).toBe('100天');
  });

  it('still pads values narrower than the format token', () => {
    const oneDay = 24 * 60 * 60 * 1000;
    expect(formatCountdown(oneDay, 'DD天').timeStr).toBe('01天');
  });

  it('handles a format without unit text', () => {
    const oneDay = 24 * 60 * 60 * 1000;
    expect(formatCountdown(oneDay, 'DD').timeStr).toBe('01');
  });
});
