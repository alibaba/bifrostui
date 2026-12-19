import { formatDate } from '../utils';

describe('formatDate range mode', () => {
  const minDate = new Date(2024, 0, 10);
  const maxDate = new Date(2024, 0, 20);

  it('still applies the min and max check after swapping a reversed range', () => {
    const result = formatDate(
      'range',
      [new Date(2024, 1, 1), new Date(2024, 0, 15)],
      minDate,
      maxDate,
    );
    expect(result?.[0]).toEqual(new Date(2024, 0, 15));
    expect(result?.[1]).toBeNull();
  });

  it('swaps a reversed in-range value', () => {
    const result = formatDate(
      'range',
      [new Date(2024, 0, 18), new Date(2024, 0, 12)],
      minDate,
      maxDate,
    );
    expect(result).toEqual([new Date(2024, 0, 12), new Date(2024, 0, 18)]);
  });
});
