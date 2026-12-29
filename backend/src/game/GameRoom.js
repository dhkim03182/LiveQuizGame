export class GameRoom {
  constructor({ id, code, hostId, maxPlayers = 5 }) {
    this.id = id;
    this.code = code;
    this.hostId = hostId;
    this.maxPlayers = maxPlayers;
    this.status = 'WAITING';
    this.players = [];
    this.currentQuestion = 0;
    this.totalQuestions = 10;
    this.createdAt = new Date();
  }

  addPlayer({ id, nickname, isHost = false }) {
    const player = {
      id,
      nickname,
      score: 0,
      isHost,
      ready: isHost
    };

    this.players.push(player);
    return player;
  }

  removePlayer(playerId) {
    this.players = this.players.filter((player) => player.id !== playerId);

    if (this.hostId === playerId && this.players.length > 0) {
      this.hostId = this.players[0].id;
      this.players[0].isHost = true;
    }
  }

  getPlayerList() {
    return this.players.map((player) => ({
      id: player.id,
      nickname: player.nickname,
      score: player.score,
      isHost: player.isHost,
      ready: player.ready
    }));
  }
}
