import { GameRoom } from './GameRoom.js';

class GameManager {
  constructor() {
    this.rooms = new Map();
  }

  createRoom({ id, code, hostId }) {
    const room = new GameRoom({ id, code, hostId });
    this.rooms.set(code, room);
    return room;
  }

  getRoom(code) {
    return this.rooms.get(code);
  }

  deleteRoom(code) {
    this.rooms.delete(code);
  }

  getRooms() {
    return Array.from(this.rooms.values());
  }
}

export const gameManager = new GameManager();
