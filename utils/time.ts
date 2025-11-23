import { WEEKS_PER_YEAR, MAX_YEARS } from '../constants';

export const getWeeksBetween = (startDate: Date, endDate: Date): number => {
  const msPerWeek = 1000 * 60 * 60 * 24 * 7;
  const diff = endDate.getTime() - startDate.getTime();
  return Math.floor(diff / msPerWeek);
};

export const calculateLifeStats = (dobString: string) => {
  const dob = new Date(dobString);
  const now = new Date();
  
  // Calculate end of life (90th birthday)
  const deathDate = new Date(dob);
  deathDate.setFullYear(dob.getFullYear() + MAX_YEARS);

  const weeksLived = getWeeksBetween(dob, now);
  const totalSeconds = (deathDate.getTime() - dob.getTime()) / 1000;
  const secondsPassed = (now.getTime() - dob.getTime()) / 1000;
  const secondsRemaining = Math.max(0, (deathDate.getTime() - now.getTime()) / 1000);

  return {
    weeksLived: Math.max(0, weeksLived),
    secondsRemaining,
    deathDate
  };
};

export const getWeekId = (weekIndex: number): string => {
    const row = Math.floor(weekIndex / WEEKS_PER_YEAR);
    const col = weekIndex % WEEKS_PER_YEAR;
    return `${row}-${col}`;
};

export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('en-US').format(Math.floor(num));
};