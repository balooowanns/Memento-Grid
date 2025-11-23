export interface UserSettings {
  dob: string; // ISO Date string YYYY-MM-DD
  isSetup: boolean;
}

export interface WeekNote {
  id: string; // composite key: "row-col"
  text: string;
  timestamp: number;
}

export interface GridState {
  totalWeeksLived: number;
  currentWeekIndex: number; // 0 to MAX_WEEKS
  secondsRemaining: number;
}

export type NoteMap = Record<string, WeekNote>;