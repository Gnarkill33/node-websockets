import { Players } from './store/players.ts';
import type { RegisteredPlayer, RegisteredPlayerWithIndex } from './types.ts';

const playerStore = new Players();

export const handleRegistration = (player: RegisteredPlayer) => {
  return playerStore.addPlayer(player);
};

export const sendSuccessResponse = (player: RegisteredPlayerWithIndex) => ({
  type: 'reg',
  data: JSON.stringify({
    name: player.name,
    index: player.index,
    error: false,
  }),
  id: 0,
});
