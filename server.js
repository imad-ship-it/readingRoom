const http = require('node:http');
const { EventEmitter } = require('node:events');
const { sendStory } = require('./story');

const serverEvents = new EventEmitter();
const port = Number(process.env.PORT ?? 3000);

serverEvents.on('storySent', () => {
  console.log('Finished sending the story.');
});

const server = http.createServer(async (request, response) => {
  response.setHeader('Content-Type', 'text/plain; charset=utf-8');

  if (request.method !== 'GET') {
    response.writeHead(405, { Allow: 'GET' });
    return response.end('Use GET to visit the reading room.\n');
  }

  if (request.url === '/') {
    return response.end('Welcome to the reading room! Visit /story to read.\n');
  }

  if (request.url !== '/story') {
    response.writeHead(404);
    return response.end('Page not found.\n');
  }

  try {
    await sendStory(response);
    serverEvents.emit('storySent');
  } catch (error) {
    console.error(error.message);
    if (!response.destroyed && !response.headersSent) {
      response.writeHead(500);
      response.end('Could not read the story.\n');
    }
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Reading room open at http://127.0.0.1:${server.address().port}`);
});
