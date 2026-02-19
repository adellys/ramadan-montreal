import { Coordinates, PrayerTimes, CalculationMethod } from 'adhan';

const MONTREAL = new Coordinates(45.5017, -73.5673);
const TIMEZONE = 'America/Toronto';

// Ramadan 1447 AH: Feb 18 – Mar 19, 2026 (30 days)
const RAMADAN_START_YEAR = 2026;
const RAMADAN_START_MONTH = 1; // 0-indexed: 1 = February
const RAMADAN_START_DAY = 18;

function formatTime(date) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: TIMEZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

function formatDate(date) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: TIMEZONE,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function getRamadanCalendar(method = 'NorthAmerica') {
  const params = CalculationMethod[method]();
  const days = [];

  for (let i = 0; i < 30; i++) {
    const date = new Date(RAMADAN_START_YEAR, RAMADAN_START_MONTH, RAMADAN_START_DAY + i);
    const pt = new PrayerTimes(MONTREAL, date, params);

    days.push({
      ramadanDay: i + 1,
      date,
      isoDate: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`,
      displayDate: formatDate(date),
      suhoor: formatTime(pt.fajr),
      iftar: formatTime(pt.maghrib),
      fajrRaw: pt.fajr,
      maghribRaw: pt.maghrib,
    });
  }

  return days;
}

export function getTodayRamadanDay() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  for (let i = 0; i < 30; i++) {
    const d = new Date(RAMADAN_START_YEAR, RAMADAN_START_MONTH, RAMADAN_START_DAY + i);
    if (d.getTime() === today.getTime()) return i + 1;
  }
  return null;
}
