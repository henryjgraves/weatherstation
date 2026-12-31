import { serve } from 'bun';
import index from './index.html';
import type { TemperatureReading } from '@/types';
import SensorSimulator from './SensorSimulator';

import SensorDataTracker from './SensorDataTracker';

const clients = new Set();

// import MQTTClient from './mqtt-client';

// const client = new MQTTClient();

const server = serve({
  routes: {
    // Serve index.html for all unmatched routes.
    '/*': index,

    '/api/temp': {
      GET() {
        console.log('/api/temp ' + new Date().toString());

        // build data package.
        const data: TemperatureReading | null =
          SensorDataTracker.getCurrentTemperatureReading();

        // actually add to the tracker when receiving data from MQTT, not on API request.

        // send response
        return Response.json(data);
      },
    },

    '/api/hum': {
      GET() {
        return Response.json({ data: '15', method: 'GET' });
      },
    },

    '/api/hello': {
      GET() {
        return Response.json({
          message: 'Hello, world!',
          method: 'GET',
        });
      },
      PUT() {
        return Response.json({
          message: 'Hello, world!',
          method: 'PUT',
        });
      },
    },

    '/api/hello/:name': (req) => {
      const name = req.params.name;
      return Response.json({
        message: `Hello, ${name}!`,
      });
    },
  },

  development: process.env.NODE_ENV !== 'production' && {
    // Enable browser hot reloading in development
    hmr: true,

    // Echo console logs from the browser to the server
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);

// at periodic intervals, call simulated publish
const simulator = new SensorSimulator();
simulator.start();
