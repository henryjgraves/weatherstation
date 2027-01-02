import mqtt from 'mqtt';

class MQTTClient {
  constructor() {
    const c = mqtt.connect('mqtt://broker.emqx.io', {
      clientId: 'dev-mqtt',
      reconnectPeriod: 1000,
    });

    c.on('connect', () => {
      console.log('client connected');
      c.subscribe('dev/topic');

      c.publish('dev/topic', Buffer<ArrayBufferLike>(20));
    });
  }

  connect() {
    this.client;
  }

  message() {
    this.client.on('message', (topic, payload) => {
      console.log(`${topic}: ${payload.toString()}`);
    });
  }

  get() {
    return this.client;
  }
}

export default MQTTClient;
