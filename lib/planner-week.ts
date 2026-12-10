const WEEK_START_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function toIsoDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

function toUtcDate(weekStartDate: string) {
  return new Date(`${weekStartDate}T00:00:00.000Z`);
}

export function isValidWeekStartDate(value: string) {
  if (!WEEK_START_PATTERN.test(value)) return false;

  const date = toUtcDate(value);

  return (
    !Number.isNaN(date.getTime()) &&
    toIsoDate(date) === value &&
    date.getUTCDay() === 1
  );
}

export function getCurrentWeekStartDate() {
  // Keep all users on the same weekly boundary, regardless of server location.
  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Mexico_City',
  }).format(new Date());
  const date = toUtcDate(today);

  date.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 6) % 7));

  return toIsoDate(date);
}

export function addWeeks(weekStartDate: string, amount: number) {
  const date = toUtcDate(weekStartDate);

  date.setUTCDate(date.getUTCDate() + amount * 7);

  return toIsoDate(date);
}

export function formatWeekRange(weekStartDate: string) {
  const start = toUtcDate(weekStartDate);
  const end = toUtcDate(weekStartDate);

  end.setUTCDate(end.getUTCDate() + 6);

  const startFormatter = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
  const endFormatter = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });

  return `${startFormatter.format(start)} - ${endFormatter.format(end)}`;
}
