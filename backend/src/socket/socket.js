import { registerRoomSocketHandlers } from './room.socket.js';

export function registerSocketHandlers(io) {
  io.on('connection', (socket) => {
    console.log(`🔌 사용자 접속: ${socket.id}`);

    registerRoomSocketHandlers(io, socket);

    socket.on('disconnect', () => {
      console.log(`❌ 사용자 종료: ${socket.id}`);
    });
  });
}
