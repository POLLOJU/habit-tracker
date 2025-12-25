export interface Progress {
    date: string;
    completed: boolean;
  }
  
  export interface Habit {
    id: string;
    name: string;
    habitTime: string;
    alarmTime: string;
    progress: Progress[];
  }
  