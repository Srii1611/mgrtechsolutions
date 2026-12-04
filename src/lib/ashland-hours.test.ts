import { describe, expect, it } from 'vitest';
import { ashlandStatus } from './ashland-hours';

// Times in UTC; Ashland is UTC-5 in December (EST).
const at = (iso: string) => ashlandStatus(new Date(iso));

describe('ashlandStatus', () => {
  it('is open on a weekday between 9am and 7pm Eastern', () => {
    expect(at('2026-12-03T14:30:00Z')).toMatchObject({ open: true, label: 'Open now', time: '9:30 AM' });
    expect(at('2026-12-03T23:59:00Z').open).toBe(true); // 6:59pm Thu
  });

  it('closes at 7pm and points to the next morning', () => {
    expect(at('2026-12-04T00:00:00Z')).toMatchObject({ open: false, label: 'Closed · back tomorrow 9am' }); // 7pm Thu
  });

  it('says today before 9am on a weekday', () => {
    expect(at('2026-12-03T12:00:00Z').label).toBe('Closed · back today 9am'); // 7am Thu
  });

  it('skips the weekend', () => {
    expect(at('2026-12-05T01:00:00Z').label).toBe('Closed · back Mon 9am'); // 8pm Fri
    expect(at('2026-12-05T18:00:00Z').label).toBe('Closed · back Mon 9am'); // 1pm Sat
    expect(at('2026-12-06T18:00:00Z').label).toBe('Closed · back tomorrow 9am'); // 1pm Sun
  });
});
