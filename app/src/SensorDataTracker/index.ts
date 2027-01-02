import type { TemperatureReading } from '@/types';

class SensorData {
  temperatureSensorReadings: TemperatureReading[];
  averageTemperature: number;
  currentTemperature: TemperatureReading | null;

  constructor() {
    this.temperatureSensorReadings = new Array<TemperatureReading>();
    this.averageTemperature = 0;
    this.currentTemperature = null;
  }

  addTemperatureReading = (data: TemperatureReading) => {
    // if the incoming reading has identical timestamps within +-1 second, disregard.
    for (let i = 0; i < this.temperatureSensorReadings.length; i++) {
      if (
        data.timestamp.getSeconds() ==
        this.temperatureSensorReadings[i]?.timestamp.getSeconds()
      ) {
        return;
      }
    }

    // once we hit 100 readings, start popping off old readings.
    if (this.temperatureSensorReadings.length >= 100) {
      this.temperatureSensorReadings.pop();
    }

    // compute average temperature
    const tempData = this.temperatureSensorReadings.map(
      (reading: TemperatureReading) => {
        return reading.temperature;
      },
    );
    // include current reading in the calculation
    tempData.push(data.temperature);
    this.averageTemperature = this.computeAverage(tempData);

    // assign extra data to the reading
    data.average = this.averageTemperature;
    data.high = this.getHighestTemperature(data.temperature);
    data.low = this.getLowestTemperature(data.temperature);

    // update current temperature
    this.currentTemperature = data;

    // add reading to the list
    this.temperatureSensorReadings.push(data);
  };

  computeAverage = (dataSet: Array<number>) => {
    let sum = 0;
    dataSet.forEach((element: number) => {
      sum += element;
    });
    return sum / dataSet.length;
  };

  getHighestTemperature = (inclusiveTemp: number) => {
    let maxTemperature: number = inclusiveTemp;

    this.temperatureSensorReadings.forEach((reading: TemperatureReading) => {
      if (reading.temperature >= maxTemperature) {
        maxTemperature = reading.temperature;
      }
    });

    return maxTemperature;
  };

  getLowestTemperature = (inclusiveTemp: number) => {
    let minTemperature: number = inclusiveTemp;

    this.temperatureSensorReadings.forEach((reading: TemperatureReading) => {
      if (reading.temperature <= minTemperature) {
        minTemperature = reading.temperature;
      }
    });

    return minTemperature;
  };

  getCurrentTemperatureReading = () => {
    return this.currentTemperature;
  };

  calculateRateOfChange = () => {
    // will return temp/hr (ie: temperature rose 5 degrees over the last hour)
    // get current reading
    const currentTemp = this.getCurrentTemperatureReading()?.temperature;
    // get reading from an hour ago

    // im tired..

    // compute the temperature difference and return it
  };
}

export default new SensorData();
