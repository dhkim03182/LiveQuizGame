<<<<<<< HEAD
# LiveQuizGame
친구들과 실시간 온라인으로 할 수 있는  마땅히 안보여서 직접 만들게 된 실시간 온라인 퀴즈게임입니다. 
=======
# 모여라 퀴즈

React + Vite 프론트엔드와 Node.js + Express + Socket.IO 백엔드를 하나로 구성한 프로젝트입니다.

## 구조
- frontend: React/Vite UI
- backend: Express/Socket.IO 실시간 서버

## 실행
### Backend
```powershell
cd backend
npm install
npm run dev
```
http://localhost:3000

### Frontend
새 터미널에서:
```powershell
cd frontend
npm install
npm run dev
```
Vite 주소는 터미널에 표시됩니다.

현재 백엔드는 DB 없이 메모리 기반 방 관리이며, 방 생성/입장/조회와 Socket.IO 로비 갱신까지 포함합니다.
>>>>>>> a1c0f53 (feat(frontend): add quiz UI and styles)
