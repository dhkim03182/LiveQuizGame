import { Router } from 'express';
import crypto from 'node:crypto';
import { gameManager } from '../game/GameManager.js';

const router = Router();

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code;

  do {
    code = Array.from({ length: 6 }, () =>
      chars[Math.floor(Math.random() * chars.length)]
    ).join('');
  } while (gameManager.getRoom(code));

  return code;
}

router.post('/', (req, res) => {
  const nickname = String(req.body?.nickname ?? '').trim();
  const hostId = String(req.body?.hostId ?? crypto.randomUUID());

  if (!nickname) {
    return res.status(400).json({ message: '닉네임을 입력해주세요.' });
  }

  const code = generateRoomCode();

  const room = gameManager.createRoom({
    id: crypto.randomUUID(),
    code,
    hostId
  });

  room.addPlayer({
    id: hostId,
    nickname,
    isHost: true
  });

  res.status(201).json({
    roomId: room.id,
    code: room.code,
    hostId: room.hostId,
    status: room.status,
    players: room.getPlayerList()
  });
});

router.post('/join', (req, res) => {
  const code = String(req.body?.code ?? '').trim().toUpperCase();
  const nickname = String(req.body?.nickname ?? '').trim();
  const playerId = String(req.body?.playerId ?? crypto.randomUUID());

  if (!code || !nickname) {
    return res.status(400).json({
      message: '방 코드와 닉네임을 입력해주세요.'
    });
  }

  const room = gameManager.getRoom(code);

  if (!room) {
    return res.status(404).json({
      message: '방을 찾을 수 없습니다.'
    });
  }

  if (room.status !== 'WAITING') {
    return res.status(400).json({
      message: '이미 게임이 시작된 방입니다.'
    });
  }

  if (room.players.length >= room.maxPlayers) {
    return res.status(400).json({
      message: '방이 가득 찼습니다.'
    });
  }

  if (room.players.some((player) => player.nickname === nickname)) {
    return res.status(409).json({
      message: '이미 사용 중인 닉네임입니다.'
    });
  }

  room.addPlayer({
    id: playerId,
    nickname,
    isHost: false
  });

  res.status(200).json({
    roomId: room.id,
    code: room.code,
    playerId,
    status: room.status,
    players: room.getPlayerList()
  });
});

router.get('/:code', (req, res) => {
  const room = gameManager.getRoom(req.params.code.toUpperCase());

  if (!room) {
    return res.status(404).json({
      message: '방을 찾을 수 없습니다.'
    });
  }

  res.json({
    roomId: room.id,
    code: room.code,
    status: room.status,
    players: room.getPlayerList()
  });
});

export default router;
