export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isYaldaPassed: boolean;
}

export interface CountdownUnit {
  label: string;
  value: number;
}
