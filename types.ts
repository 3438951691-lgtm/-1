export enum AppMode {
  BOOT = 'BOOT',
  MENU = 'MENU',
  SYNC_TEST = 'SYNC_TEST',
  COUNTDOWN = 'COUNTDOWN',
  SECRET_ACCESS = 'SECRET_ACCESS',
  LOVE_LETTER = 'LOVE_LETTER',
  GENERATOR = 'GENERATOR'
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctIndex: number; // For "Sync" logic, usually the answer the partner prefers
}

export enum SecurityLevel {
  LEVEL_1 = 'PUBLIC',
  LEVEL_5 = 'TOP SECRET',
  TERMINAL_DOGMA = 'RESTRICTED'
}