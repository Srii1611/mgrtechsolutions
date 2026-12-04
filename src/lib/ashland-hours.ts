/**
 * Ashland time and whether calls are being answered, for the Contact page's
 * "Talk to a human" card. Hours match SITE.hours: Mon–Fri, 9am–7pm Eastern.
 */
const TZ = 'America/New_York';
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const OPEN_HOUR = 9;
const CLOSE_HOUR = 19;

export function ashlandStatus(now: Date): { time: string; open: boolean; label: string } {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: TZ, weekday: 'short', hour: 'numeric', hourCycle: 'h23' })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  const day = parts.weekday;
  const hour = Number(parts.hour);
  const time = new Intl.DateTimeFormat('en-US', { timeZone: TZ, hour: 'numeric', minute: '2-digit' }).format(now);
  const weekday = WEEKDAYS.includes(day);
  const open = weekday && hour >= OPEN_HOUR && hour < CLOSE_HOUR;
  if (open) return { time, open, label: 'Open now' };
  if (weekday && hour < OPEN_HOUR) return { time, open, label: 'Closed · back today 9am' };
  const i = WEEK.indexOf(day);
  for (let k = 1; k <= 7; k++) {
    const next = WEEK[(i + k) % 7];
    if (WEEKDAYS.includes(next)) return { time, open, label: `Closed · back ${k === 1 ? 'tomorrow' : next} 9am` };
  }
  return { time, open, label: 'Closed' };
}
