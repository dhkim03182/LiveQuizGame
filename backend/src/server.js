import express from 'express';
import http from 'node:http';
import { Server } from 'socket.io';
import roomRoutes from './routes/room.routes.js';
import { registerSocketHandlers } from './socket/socket.js';

const app = express();
const server = http.createServer(app);

const PORT = process.env.PORT || 3000;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

const io = new Server(server, {
  cors: {
    origin: FRONTEND_URL,
    methods: ['GET', 'POST']
  }
});

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: '🎮 모여라 퀴즈 서버가 정상적으로 실행 중입니다.'
  });
});

app.use('/api/rooms', roomRoutes);

registerSocketHandlers(io);

server.listen(PORT, () => {
  console.log('');
  console.log('🎮 모여라 퀴즈 서버 시작');
  console.log(`🚀 Server: http://localhost:${PORT}`);
  console.log('🔌 Socket.IO: Ready');
  console.log('');
});
