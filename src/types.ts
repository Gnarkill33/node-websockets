import { WebSocket } from 'ws';

export interface WebSocketWithId extends WebSocket {
  id: string;
}

export interface RegisteredPlayer {
  name: string;
  password: string;
}

export interface RegisteredPlayerWithIndex extends RegisteredPlayer {
  index: number | string;
}

export interface IncomingMessage {
  type: string;
  data: unknown;
  id: 0;
}
