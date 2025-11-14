import type { RegisteredPlayer, RegisteredPlayerWithIndex } from '../types';

export class Players {
  private players = new Map();
  private playerIndex = 0;

  addPlayer(player: RegisteredPlayer): RegisteredPlayerWithIndex {
    const newPlayer = { ...player, index: this.playerIndex++ };
    this.players.set(player.name, newPlayer);

    return newPlayer;
  }
}
