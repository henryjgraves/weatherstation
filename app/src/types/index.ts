export interface TemperatureReading {
  temperature: number;
  humidity: number;
  timestamp: Date;
  average?: number;
  high?: number;
  low?: number;
}
