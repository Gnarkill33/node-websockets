import * as fs from 'fs';
import * as path from 'path';
import * as http from 'http';
import { WebSocketServer } from 'ws';
import { WSS_HOST, WSS_PORT } from '../constants.ts';
import { handleIncomingMessage } from '../utils.ts';
import { randomUUID } from 'node:crypto';
import type { WebSocketWithId } from '../types.ts';

export const httpServer = http.createServer(function (req, res) {
  const __dirname = path.resolve(path.dirname(''));
  const file_path = __dirname + (req.url === '/' ? '/front/index.html' : '/front' + req.url);
  fs.readFile(file_path, function (err, data) {
    if (err) {
      res.writeHead(404);
      res.end(JSON.stringify(err));
      return;
    }
    res.writeHead(200);
    res.end(data);
  });
});

const wss = new WebSocketServer({
  host: WSS_HOST,
  port: WSS_PORT,
});

wss.on('listening', () => {
  console.log(`Websocket server started on ${WSS_HOST} ${WSS_PORT}`);
});

wss.on('connection', (ws: WebSocketWithId) => {
  ws.id = randomUUID();
  ws.on('error', console.error);

  console.log(`Player ${ws.id} joined the server`);

  ws.on('message', async (message) => {
    try {
      const stringifiedMessage = message.toString();
      const parsedmessage = JSON.parse(stringifiedMessage);
      console.log(parsedmessage);
      handleIncomingMessage(parsedmessage, ws);
    } catch (error) {
      console.error(error);
    }
  });
});
