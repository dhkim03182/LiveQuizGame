import { gameManager } from '../game/GameManager.js';

export function registerRoomSocketHandlers(io, socket) {
  socket.on('join_room', ({ code, playerId }) => {
    const normalizedCode = String(code ?? '').toUpperCase();
    const room = gameManager.getRoom(normalizedCode);

    if (!room) {
      socket.emit('room_error', { message: '방을 찾을 수 없습니다.' });
      return;
    }

    const player = room.players.find((item) => item.id === playerId);

    if (!player) {
      socket.emit('room_error', { message: '참가자 정보를 찾을 수 없습니다.' });
      return;
    }

    socket.join(normalizedCode);
    socket.data.roomCode = normalizedCode;
    socket.data.playerId = playerId;

    io.to(normalizedCode).emit('room_updated', {
      code: room.code,
      status: room.status,
      players: room.getPlayerList()
    });
  });

  socket.on('leave_room', () => {
    removeSocketPlayer(io, socket);
  });

  socket.on('disconnect', () => {
    removeSocketPlayer(io, socket);
  });
}

function removeSocketPlayer(io, socket) {
  const code = socket.data.roomCode;
  const playerId = socket.data.playerId;

  if (!code || !playerId) return;

  const room = gameManager.getRoom(code);
  if (!room) return;

  room.removePlayer(playerId);

  if (room.players.length === 0) {
    gameManager.deleteRoom(code);
    return;
  }

  io.to(code).emit('room_updated', {
    code: room.code,
    status: room.status,
    players: room.getPlayerList()
  });
}
