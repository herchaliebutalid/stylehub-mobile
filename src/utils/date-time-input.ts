/**
 * Human-friendly mobile date/time inputs.
 *
 * The mobile app displays:
 * - MM/DD/YYYY
 * - h:mm AM/PM
 *
 * The Laravel API continues to receive:
 * - YYYY-MM-DD
 * - HH:mm
 * - YYYY-MM-DD HH:mm:ss
 */

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

function isRealDate(
  year: number,
  month: number,
  day: number,
): boolean {
  if (
    year < 1000 ||
    year > 9999 ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > 31
  ) {
    return false;
  }

  const candidate = new Date(
    Date.UTC(year, month - 1, day),
  );

  return (
    candidate.getUTCFullYear() === year &&
    candidate.getUTCMonth() === month - 1 &&
    candidate.getUTCDate() === day
  );
}

/**
 * Convert MM/DD/YYYY to YYYY-MM-DD.
 */
export function dateInputToIso(
  value: string,
): string | null {
  const match =
    /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(
      value.trim(),
    );

  if (!match) {
    return null;
  }

  const month = Number(match[1]);
  const day = Number(match[2]);
  const year = Number(match[3]);

  if (!isRealDate(year, month, day)) {
    return null;
  }

  return `${year}-${pad2(month)}-${pad2(day)}`;
}

/**
 * Convert YYYY-MM-DD to MM/DD/YYYY.
 */
export function isoDateToInput(
  value: string,
): string {
  const match =
    /^(\d{4})-(\d{2})-(\d{2})$/.exec(
      value.trim(),
    );

  if (!match) {
    return value;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (!isRealDate(year, month, day)) {
    return value;
  }

  return `${match[2]}/${match[3]}/${match[1]}`;
}

/**
 * Convert 12-hour time to 24-hour time.
 *
 * Examples:
 * 9:30 AM  -> 09:30
 * 2:30 PM  -> 14:30
 * 12:00 AM -> 00:00
 * 12:00 PM -> 12:00
 */
export function time12InputTo24(
  value: string,
): string | null {
  const match =
    /^(0?[1-9]|1[0-2]):([0-5]\d)\s*(AM|PM)$/i.exec(
      value.trim(),
    );

  if (!match) {
    return null;
  }

  const hour12 = Number(match[1]);

  const hour24 =
    (hour12 % 12) +
    (match[3].toUpperCase() === 'PM'
      ? 12
      : 0);

  return `${pad2(hour24)}:${match[2]}`;
}

/**
 * Convert 24-hour time to 12-hour time.
 *
 * Examples:
 * 09:30 -> 9:30 AM
 * 14:30 -> 2:30 PM
 * 00:00 -> 12:00 AM
 * 12:00 -> 12:00 PM
 */
export function time24To12Input(
  value: string,
): string {
  const match =
    /^(\d{2}):(\d{2})(?::\d{2})?$/.exec(
      value.trim(),
    );

  if (!match) {
    return value;
  }

  const hour = Number(match[1]);
  const minute = Number(match[2]);

  if (hour > 23 || minute > 59) {
    return value;
  }

  const hour12 = hour % 12 || 12;

  const period = hour >= 12
    ? 'PM'
    : 'AM';

  return `${hour12}:${match[2]} ${period}`;
}

/**
 * Convert a promotion date/time into Laravel format.
 *
 * Input:
 * 09/30/2026 11:59 PM
 *
 * Output:
 * 2026-09-30 23:59:00
 */
export function promoDateTimeInputToApi(
  value: string,
): string | null {
  const match =
    /^(\d{2}\/\d{2}\/\d{4})\s+(0?[1-9]|1[0-2]):([0-5]\d)\s*(AM|PM)$/i.exec(
      value.trim(),
    );

  if (!match) {
    return null;
  }

  const isoDate = dateInputToIso(
    match[1],
  );

  const time24 = time12InputTo24(
    `${match[2]}:${match[3]} ${match[4]}`,
  );

  if (!isoDate || !time24) {
    return null;
  }

  return `${isoDate} ${time24}:00`;
}

/**
 * Convert Laravel promotion date/time
 * into the mobile display format.
 *
 * Input:
 * 2026-09-30 23:59:00
 *
 * Output:
 * 09/30/2026 11:59 PM
 */
export function promoApiDateTimeToInput(
  value: string,
): string {
  const match =
    /^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2})(?::\d{2})?$/.exec(
      value.trim(),
    );

  if (!match) {
    return value;
  }

  const dateInput = isoDateToInput(
    match[1],
  );

  const timeInput = time24To12Input(
    match[2],
  );

  if (
    dateInput === match[1] ||
    timeInput === match[2]
  ) {
    return value;
  }

  return `${dateInput} ${timeInput}`;
}