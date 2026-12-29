import React, { useEffect, useMemo, useState } from "react";
import { Link, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronDown, Clock3, Copy,
  Crown, DoorOpen, Gamepad2, Home, LogIn, Menu, Plus, QrCode, RotateCcw,
  Settings, Sparkles, Trophy, UserPlus, Users, X, Zap
} from "lucide-react";

const AVATARS = ["purple", "mint", "pink", "yellow", "blue"];
const DEFAULT_PLAYERS = [
  { id: 1, name: "김도현", color: "purple", score: 860, ready: true },
  { id: 2, name: "민수", color: "mint", score: 720, ready: true },
  { id: 3, name: "지민", color: "pink", score: 640, ready: true },
  { id: 4, name: "준호", color: "yellow", score: 580, ready: true },
  { id: 5, name: "서연", color: "blue", score: 500, ready: true },
];

const QUESTIONS = [
  { category: "일반상식", question: "대한민국의 수도는 어디일까요?", answers: ["서울", "부산", "인천", "대구"], correct: 0 },
  { category: "과학", question: "물이 끓는 표준 기압에서의 온도는?", answers: ["90℃", "100℃", "110℃", "120℃"], correct: 1 },
  { category: "IT", question: "HTML의 H는 무엇을 의미할까요?", answers: ["Hyper", "High", "Home", "Host"], correct: 0 },
  { category: "스포츠", question: "축구에서 한 팀의 경기장 선수는 몇 명일까요?", answers: ["9명", "10명", "11명", "12명"], correct: 2 },
  { category: "음악", question: "피아노의 일반적인 건반 수는?", answers: ["66개", "76개", "88개", "96개"], correct: 2 },
  { category: "게임", question: "리그 오브 레전드의 소환사의 협곡은 몇 개의 공격로를 가질까요?", answers: ["2개", "3개", "4개", "5개"], correct: 1 },
  { category: "역사", question: "훈민정음을 창제한 왕은?", answers: ["세종대왕", "태종", "영조", "정조"], correct: 0 },
  { category: "일반상식", question: "지구가 태양을 한 바퀴 도는 데 걸리는 시간은?", answers: ["약 하루", "약 한 달", "약 1년", "약 10년"], correct: 2 },
  { category: "IT", question: "웹 페이지의 스타일을 담당하는 언어는?", answers: ["HTML", "CSS", "SQL", "Python"], correct: 1 },
  { category: "과학", question: "태양계에서 가장 큰 행성은?", answers: ["지구", "토성", "목성", "해왕성"], correct: 2 },
];

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/room/create" element={<CreateRoomPage />} />
      <Route path="/room/join" element={<JoinRoomPage />} />
      <Route path="/room/game" element={<LobbyPage />} />
      <Route path="/game/play" element={<GamePage />} />
      <Route path="/game/result" element={<ResultPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/history" element={<HistoryPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function AppShell({ children, hideHeader = false }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <div className="app-shell">
      <div className="ambient ambient-1" /><div className="ambient ambient-2" /><div className="ambient ambient-3" />
      {!hideHeader && <Header onMenu={() => setMobileOpen(v => !v)} mobileOpen={mobileOpen} />}
      {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}
      <main>{children}</main>
    </div>
  );
}

function Header({ onMenu, mobileOpen }) {
  const location = useLocation();
  const navigate = useNavigate();
  const activeGame = ["/room/game", "/game/play"].includes(location.pathname);
  return (
    <header className="header">
      <Link to="/" className="brand"><span className="brand-mark">Q</span><span>모여라 퀴즈</span></Link>
      {activeGame ? <div className="header-center"><span className="live-dot" /> 친구 5명과 함께하는 중</div> : <div className="header-center muted">친구들과 가볍게 즐기는 실시간 퀴즈</div>}
      <div className="header-actions">
        <button className="ghost-btn" onClick={() => navigate("/room/join")}><UserPlus size={16}/> 친구 초대</button>
        <button className="profile-btn" onClick={() => navigate("/profile")}>김도현 <ChevronDown size={14}/></button>
        <button className="mobile-menu-btn" onClick={onMenu} aria-label="메뉴">{mobileOpen ? <X size={20}/> : <Menu size={20}/>}</button>
      </div>
    </header>
  );
}

function MobileMenu({ onClose }) {
  return <div className="mobile-menu card">
    <Link to="/" onClick={onClose}>홈</Link><Link to="/room/create" onClick={onClose}>방 만들기</Link>
    <Link to="/room/join" onClick={onClose}>방 참여하기</Link><Link to="/history" onClick={onClose}>게임 기록</Link><Link to="/profile" onClick={onClose}>프로필</Link>
  </div>;
}

function PageTitle({ back = "/", eyebrow = "뒤로가기", title, description }) {
  return <div className="page-title">
    <Link to={back} className="back-link"><ArrowLeft size={14}/> {eyebrow}</Link>
    <h1>{title}</h1>{description && <p>{description}</p>}
  </div>;
}

function HomePage() {
  const navigate = useNavigate();
  const [nickname, setNickname] = useState("김도현");
  const categories = ["전체", "일반상식", "게임", "연예", "스포츠", "음악", "과학", "IT"];
  const [category, setCategory] = useState("전체");
  return <AppShell>
    <section className="hero-grid">
      <div className="hero-copy">
        <div className="eyebrow"><Sparkles size={14}/> 오늘의 퀴즈 스트레칭</div>
        <h1>지금, 친구들과<br/><strong>퀴즈 한 판</strong> 어때요?</h1>
        <p>방을 만들고, 친구를 초대하고,<br/>함께 퀴즈를 풀며 점수를 겨뤄보세요!</p>
        <div className="hero-buttons">
          <button className="primary-btn" onClick={() => navigate("/room/create")}><Plus size={18}/> 방 만들기</button>
          <button className="secondary-btn" onClick={() => navigate("/room/join")}><DoorOpen size={18}/> 방 참여하기</button>
        </div>
        <div className="category-card">
          <span className="mini-title">퀴즈 카테고리</span>
          <div className="chips">{categories.map(x => <button key={x} className={category === x ? "chip active" : "chip"} onClick={() => setCategory(x)}>{x}</button>)}</div>
        </div>
        <div className="nickname-inline"><span>플레이 닉네임</span><input value={nickname} maxLength={10} onChange={e => setNickname(e.target.value)} /><Check size={14}/></div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="dot-grid" />
        <div className="floating-q">Q</div>
        <div className="floating-card">
          <div className="float-title"><span className="tiny-avatar purple">Q</span> 퀴즈 시작!</div>
          <div className="tiny-line"/><div className="tiny-line short"/>
          <div className="float-choice"><span/> 정답을 골라주세요</div>
        </div>
        <div className="crown">♛</div><div className="hero-badge"><Zap size={14}/> 빠른 정답 + 보너스</div>
      </div>
      <div className="ranking-mini card">
        <div className="card-title-row"><span>최근 게임</span><Trophy size={16}/></div>
        <div className="mini-history"><span className="avatar small purple">김</span><div><b>우리들의 지식 배틀</b><small>10문제 · 5명 참여</small></div><strong>1위</strong></div>
        <Link to="/history">게임 기록 보기 <ArrowRight size={14}/></Link>
      </div>
    </section>
  </AppShell>;
}

function LoginPage() {
  const navigate = useNavigate(); const [name, setName] = useState("");
  return <AppShell><div className="login-wrap"><section className="login-card card">
    <span className="brand-mark">Q</span><h1>모여라 퀴즈</h1><p>친구들과 함께하기 위한 닉네임을 입력해주세요.</p>
    <input value={name} onChange={e => setName(e.target.value)} placeholder="닉네임" maxLength={10} />
    <button className="primary-btn full" disabled={!name.trim()} onClick={() => navigate("/")}><LogIn size={16}/> 시작하기</button>
    <small><CheckCircle2 size={12}/> 로그인 없이 바로 즐기는 데모 모드</small>
  </section></div></AppShell>;
}

function CreateRoomPage() {
  const navigate = useNavigate(); const [max, setMax] = useState(5); const [mode, setMode] = useState("일반 퀴즈"); const [category, setCategory] = useState("전체"); const [count, setCount] = useState(10); const [title, setTitle] = useState("우리들의 지식 배틀");
  const create = () => { sessionStorage.setItem("roomTitle", title || "친구들의 퀴즈방"); navigate("/room/game"); };
  return <AppShell><PageTitle title="방 만들기" description="친구들과 플레이할 퀴즈 방의 설정을 정해주세요." />
    <div className="two-col"><section className="form-card card">
      <Field label="방 제목"><input value={title} onChange={e => setTitle(e.target.value)} maxLength={24}/></Field>
      <Field label="최대 인원"><div className="segmented">{[2,3,4,5,6,8].map(x => <button key={x} className={max === x ? "active" : ""} onClick={() => setMax(x)}>{x}명</button>)}</div></Field>
      <Field label="퀴즈 카테고리"><select value={category} onChange={e => setCategory(e.target.value)}>{["전체","일반상식","게임","연예","스포츠","음악","과학","IT"].map(x => <option key={x}>{x}</option>)}</select></Field>
      <Field label="문제 수"><div className="segmented">{[5,10,15,20].map(x => <button key={x} className={count === x ? "active" : ""} onClick={() => setCount(x)}>{x}문제</button>)}</div></Field>
      <Field label="게임 방식"><div className="segmented two">{["일반 퀴즈","속도 퀴즈"].map(x => <button key={x} className={mode === x ? "active" : ""} onClick={() => setMode(x)}>{x}</button>)}</div></Field>
      <button className="primary-btn full" onClick={create}>방 생성하기 <ArrowRight size={17}/></button>
    </section><aside className="tip-panel"><span className="tip-icon"><Users size={30}/></span><h3>친구들과 바로 시작</h3><p>방을 만들면 고유한 방 코드가 생성됩니다. 코드를 친구에게 보내고 모두 준비되면 게임을 시작하세요.</p><div className="tiny-users">● ● ● ● ●</div><div className="settings-summary"><span>카테고리</span><b>{category}</b><span>문제 수</span><b>{count}문제</b><span>방식</span><b>{mode}</b></div></aside></div>
  </AppShell>;
}

function JoinRoomPage() {
  const navigate = useNavigate(); const [code, setCode] = useState(""); const [error, setError] = useState("");
  const join = () => { if (code.trim().length < 4) { setError("방 코드는 4자 이상 입력해주세요."); return; } sessionStorage.setItem("roomCode", code.toUpperCase()); navigate("/room/game"); };
  return <AppShell><PageTitle title="방 참여하기" description="친구가 공유한 방 코드를 입력하세요." />
    <div className="join-wrap"><section className="join-card card">
      <div className="join-code-label">ROOM CODE</div><div className="join-input"><input value={code} onChange={e => {setCode(e.target.value.toUpperCase()); setError("")}} maxLength={8} placeholder="예: 7F3K9" onKeyDown={e => e.key === "Enter" && join()} /><button className="primary-btn" onClick={join}>참여하기 <ArrowRight size={17}/></button></div>
      {error && <div className="error-text">{error}</div>}
      <div className="or">또는</div><button className="qr-box"><QrCode size={36}/><div><b>QR 코드로 참여하기</b><span>친구가 생성한 QR 코드를 스캔해서 바로 참여할 수 있어요.</span></div><ArrowRight size={16}/></button>
    </section></div></AppShell>;
}

function LobbyPage() {
  const navigate = useNavigate(); const [ready, setReady] = useState(true); const [copied, setCopied] = useState(false); const [players, setPlayers] = useState(DEFAULT_PLAYERS); const title = sessionStorage.getItem("roomTitle") || "우리들의 지식 배틀"; const code = sessionStorage.getItem("roomCode") || "7F3K9";
  const copy = async () => { try { await navigator.clipboard.writeText(code); } catch {} setCopied(true); setTimeout(() => setCopied(false), 1200); };
  const toggle = () => { setReady(v => !v); setPlayers(ps => ps.map((p,i) => i===0 ? {...p,ready:!ready} : p)); };
  return <AppShell><PageTitle title="게임 대기방" description="친구가 모두 들어오면 준비 상태를 확인하고 시작하세요." />
    <div className="lobby-grid"><section className="lobby-info card"><div className="room-code"><span>방 코드</span><b>{code}</b><button onClick={copy} className="icon-btn" title="코드 복사">{copied ? <Check size={15}/> : <Copy size={15}/>}</button>{copied && <em>복사됨!</em>}</div>
      <div className="game-summary"><span className="game-icon"><Gamepad2 size={23}/></span><div><b>{title}</b><span>5명 / 5명 · 일반 퀴즈 · 10문제</span></div></div>
      <dl><div><dt>방장</dt><dd>👑 김도현</dd></div><div><dt>상태</dt><dd className="green">모두 준비 완료</dd></div><div><dt>문제 카테고리</dt><dd>전체</dd></div></dl>
      <div className="lobby-actions"><button className={ready ? "ready-toggle active" : "ready-toggle"} onClick={toggle}><CheckCircle2 size={16}/> {ready ? "준비 완료" : "준비하기"}</button><button className="primary-btn" disabled={!ready} onClick={() => navigate("/game/play")}>게임 시작하기 <ArrowRight size={17}/></button></div>
    </section><section className="players-card card"><div className="card-title-row"><b>참가자 목록</b><span>{players.length} / 5</span></div>{players.map((p,i)=><div className="player-row" key={p.id}><span className={`avatar ${p.color}`}>{p.name.slice(0,1)}</span><b>{p.name} {i===0&&<Crown size={13} className="crown-icon"/>}{i===0&&<small className="me-label">나</small>}</b><span className={p.ready ? "ready" : "not-ready"}>{p.ready?<><CheckCircle2 size={14}/> 준비완료</>:"대기 중"}</span></div>)}<div className="chat-hint"><span><Sparkles size={13}/> 모두 준비되었어요! 게임을 시작해보세요.</span><Settings size={13}/></div></section></div>
  </AppShell>;
}

function GamePage() {
  const navigate = useNavigate(); const [index, setIndex] = useState(0); const [selected, setSelected] = useState(null); const [locked, setLocked] = useState(false); const [time, setTime] = useState(15); const [score, setScore] = useState(0); const [answers, setAnswers] = useState([]);
  const q = QUESTIONS[index];
  useEffect(() => { setTime(15); setSelected(null); setLocked(false); }, [index]);
  useEffect(() => { if (locked) return; const t=setInterval(()=>setTime(v=>{ if(v<=1){setLocked(true);setAnswers(a=>[...a,false]); return 0;} return v-1;}),1000); return()=>clearInterval(t); }, [index,locked]);
  const choose = i => { if (!locked) setSelected(i); };
  const next = () => { if (selected === null || locked) return; const correct=selected===q.correct; setLocked(true); setAnswers(a=>[...a,correct]); if(correct) setScore(s=>s+100+time*5); };
  const advance = () => { if (index===QUESTIONS.length-1) { sessionStorage.setItem("lastScore", String(score)); navigate("/game/result"); } else setIndex(i=>i+1); };
  return <AppShell><section className="play-top"><span><b>{index+1}</b> / {QUESTIONS.length}</span><div className="progress"><i style={{width:`${((index+1)/QUESTIONS.length)*100}%`}}/></div><span className={time<=5?"timer urgent":"timer"}><Clock3 size={18}/> {time}초</span></section>
    <div className="play-grid"><section className="question-card card"><div className="question-meta"><span className="category-pill">{q.category}</span><span>문제 {index+1}</span></div><h2>{q.question}</h2><div className="answer-grid">{q.answers.map((answer,i)=><button key={answer} className={`answer ${selected===i?"selected":""} ${locked&&i===q.correct?"correct":""} ${locked&&selected===i&&i!==q.correct?"wrong":""}`} onClick={()=>choose(i)}><span>{String.fromCharCode(65+i)}</span>{answer}{locked&&i===q.correct&&<Check size={17} className="answer-icon"/>}</button>)}</div>
      <div className="my-score"><span>내 점수</span><b>{score.toLocaleString()}점</b></div>{locked ? <button className="primary-btn next-btn" onClick={advance}>{index===QUESTIONS.length-1?"결과 보기":"다음 문제"} <ArrowRight size={17}/></button> : <button className="primary-btn next-btn" disabled={selected===null} onClick={next}>정답 제출 <Check size={17}/></button>}
    </section><LiveRanking myScore={score}/></div></AppShell>;
}

function LiveRanking({ myScore }) {
  const ranking = useMemo(() => DEFAULT_PLAYERS.map((p,i)=>({...p,score:i===0?myScore:p.score})).sort((a,b)=>b.score-a.score),[myScore]);
  return <aside className="live-ranking card"><div className="card-title-row"><div><span className="live-label">LIVE SCORE</span><h3>지금 순위</h3></div><span className="live-badge">● LIVE</span></div>{ranking.map((p,i)=><div className={`score-row ${p.name==="김도현"?"me":""}`} key={p.id}><span className="rank">{i+1}</span><span className={`avatar small ${p.color}`}>{p.name.slice(0,1)}</span><b>{p.name}</b><strong>{p.score.toLocaleString()}<small>점</small></strong></div>)}<div className="bonus-tip"><Zap size={15}/> 빠르게 맞히면 보너스 점수를 받을 수 있어요.</div></aside>;
}

function ResultPage() {
  const navigate=useNavigate(); const myScore=Number(sessionStorage.getItem("lastScore")||860); const results=[{...DEFAULT_PLAYERS[0],score:myScore},...DEFAULT_PLAYERS.slice(1)].sort((a,b)=>b.score-a.score);
  return <AppShell><section className="result-head"><div className="trophy"><Trophy size={31}/></div><h1>게임이 종료되었습니다!</h1><p>모두 수고했어요! 최종 순위를 확인해보세요.</p></section><section className="podium"><div className="podium-stat second"><span>2</span><b>{results[1]?.name}</b><strong>{results[1]?.score}점</strong></div><div className="podium-stat first"><Crown size={20}/><span>1</span><b>{results[0]?.name}</b><strong>{results[0]?.score}점</strong></div><div className="podium-stat third"><span>3</span><b>{results[2]?.name}</b><strong>{results[2]?.score}점</strong></div></section><section className="result-card card">{results.map((p,i)=><div className={`result-row ${i===0?"winner":""}`} key={p.id}><span className="result-rank">{i+1}</span><span className={`avatar small ${p.color}`}>{p.name.slice(0,1)}</span><b>{p.name}</b>{i===0&&<Crown size={15} className="gold-crown"/>}<strong>{p.score.toLocaleString()}<small>점</small></strong></div>)}</section><div className="result-actions"><button className="secondary-btn" onClick={()=>navigate("/game/play")}><RotateCcw size={16}/> 다시하기</button><button className="secondary-btn" onClick={()=>navigate("/history")}><Trophy size={16}/> 기록 보기</button><button className="primary-btn" onClick={()=>navigate("/")}><Home size={16}/> 메인으로</button></div></AppShell>;
}

function ProfilePage(){ return <AppShell><PageTitle title="내 프로필" description="친구들에게 보여줄 기본 정보를 관리하세요."/><div className="profile-grid"><section className="profile-card card"><span className="profile-avatar">김</span><h2>김도현</h2><p>퀴즈를 즐기는 플레이어</p><div className="stat-grid"><Stat n="12" label="게임"/><Stat n="8" label="승리"/><Stat n="74%" label="정답률"/><Stat n="2,840" label="최고점"/></div></section><section className="settings-card card"><div className="card-title-row"><b>설정</b><Settings size={17}/></div><div className="setting-row"><span>게임 초대 알림</span><button className="toggle on"><i/></button></div><div className="setting-row"><span>문제 효과음</span><button className="toggle on"><i/></button></div><div className="setting-row"><span>친구 공개 프로필</span><button className="toggle"><i/></button></div></section></div></AppShell> }
function Stat({n,label}){return <div><strong>{n}</strong><span>{label}</span></div>}
function HistoryPage(){const rows=["우리들의 지식 배틀","금요일 퀴즈 모임","게임 상식 대전","IT 개발자 퀴즈"];return <AppShell><PageTitle title="게임 기록" description="최근 친구들과 플레이한 퀴즈를 확인하세요."/><section className="history-card card">{rows.map((x,i)=><div className="history-row" key={x}><span className={`history-icon ${AVATARS[i]}`}><Trophy size={16}/></span><div><b>{x}</b><small>2026.10.{String(4-i).padStart(2,"0")} · 5명 · 10문제</small></div><strong>{["1위","2위","1위","3위"][i]}</strong><span className="history-score">{[2840,1920,2410,1560][i]}점</span></div>)}</section></AppShell>}
function NotFound(){return <AppShell><div className="not-found"><span className="brand-mark">?</span><h1>페이지를 찾을 수 없어요</h1><Link className="primary-btn" to="/"><Home size={16}/> 메인으로</Link></div></AppShell>}
function Field({label,children}){return <div className="field"><label>{label}</label>{children}</div>}

export default App;
