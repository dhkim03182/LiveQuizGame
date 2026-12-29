# 모여라 퀴즈 Backend

ES Module 방식으로 구성된 Node.js + Express + Socket.IO 백엔드입니다.

## 실행

```powershell
npm install
npm run dev
```

서버:
http://localhost:3000

## REST API

### 방 생성

POST `/api/rooms`

```json
{
  "nickname": "도현"
}
```

### 방 입장

POST `/api/rooms/join`

```json
{
  "code": "ABC123",
  "nickname": "친구1"
}
```

### 방 조회

GET `/api/rooms/ABC123`

## Socket.IO

- `join_room`
- `leave_room`
- `room_updated`
- `room_error`

현재는 DB 없이 메모리에서 방을 관리합니다.
