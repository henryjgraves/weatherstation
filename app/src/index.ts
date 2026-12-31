import { serve } from 'bun';
import index from './index.html';

import MQTTClient from './mqtt-client';

const client = new MQTTClient();

const server = serve({
  routes: {
    // Serve index.html for all unmatched routes.
    '/*': index,

    '/api/temp': {
      GET() {
        console.log('api/temp');
        // get temperature from mqtt client
        return Response.json({ temp: '20', method: 'GET' });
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
