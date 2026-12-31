import SensorDataTracker from '@/SensorDataTracker';
import type { TemperatureReading } from '@/types';

class SensorSimulator {
  min: number = 0;
  max: number = 0;

  constructor() {
    this.min = 5;
    this.max = 40;
    console.log('Simulator ready to start!');
  }

  getRandom = (min: number, max: number) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  simulateTemperaturePublish = () => {
    console.log('simulating temperature reading publish...');
    const temperatureReading: TemperatureReading = {
      temperature: this.getRandom(this.min, this.max),
      humidity: this.getRandom(this.min, this.max),
      timestamp: new Date(),
    };
    try {
      SensorDataTracker.addTemperatureReading(temperatureReading);
    } catch (error) {
      console.error(
        'Error while simulating a temperature reading publish: ',
        error,
      );
    }
  };

  poll = async () => {
    this.simulateTemperaturePublish();
    return new Promise((resolve) =>
      setTimeout(this.poll, this.getRandom(5000, 15000)),
    );
  };

  start = () => {
    console.log('Starting simulation...');
    this.poll();
  };
}

export default SensorSimulator;
