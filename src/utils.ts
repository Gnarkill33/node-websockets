import { handleRegistration, sendSuccessResponse } from './handlers.ts';
import type { IncomingMessage, WebSocketWithId } from './types.ts';

export const handleIncomingMessage = (message: IncomingMessage, ws: WebSocketWithId) => {
  const { type, data } = message;

  if (typeof data === 'string') {
    const parsedData = JSON.parse(data);
    switch (type) {
      case 'reg':
        const registeredPlayer = handleRegistration(parsedData);
        const stringifiedResponse = JSON.stringify(sendSuccessResponse(registeredPlayer));
        ws.send(stringifiedResponse);
        break;
    }
  }
};
