import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom"
import { useRef, useState, useEffect } from "react"
import CounterApp from "./CounterApp"
import TodoListApp from "./TodoListApp"

// ─── 시계 컴포넌트 ───────────────────────────────────────────────
function Clock() {
    const [now, setNow] = useState(new Date());

    useEffect(() => {
        // ① setInterval로 1초마다 현재 시간 업데이트
        const intervalId = setInterval(() => {
            setNow(new Date());
        }, 1000);

        // ② cleanup: 컴포넌트가 언마운트되거나 effect가 재실행되기 직전에
        //    clearInterval을 호출해 타이머 누수를 방지
        return () => {
            clearInterval(intervalId);
        };
    }, []); // ③ 빈 배열 → 마운트 시 딱 한 번만 실행

    // 시/분/초를 항상 두 자리로 포맷
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");

    // 날짜 포맷 (예: 2025. 06. 05.)
    const dateStr = now.toLocaleDateString("ko-KR", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    });

    return (
        <div style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            background: "#1e1e2e",
            color: "#cdd6f4",
            padding: "12px 18px",
            borderRadius: "12px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.3)",
            textAlign: "center",
            zIndex: 9999,
            userSelect: "none",
        }}>
            {/* 시:분:초 */}
            <div style={{ fontSize: "28px", fontWeight: "bold", letterSpacing: "2px", fontFamily: "monospace" }}>
                <span style={{ color: "#89b4fa" }}>{hh}</span>
                <span style={{ color: "#6c7086", margin: "0 2px" }}>:</span>
                <span style={{ color: "#89b4fa" }}>{mm}</span>
                <span style={{ color: "#6c7086", margin: "0 2px" }}>:</span>
                <span style={{ color: "#a6e3a1" }}>{ss}</span>
            </div>
            {/* 날짜 */}
            <div style={{ fontSize: "12px", color: "#6c7086", marginTop: "4px" }}>
                {dateStr}
            </div>
        </div>
    );
}

// 배경음악 컨트롤러 컴포넌트
function MusicPlayer() {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(0.5);

    function togglePlay() {
        const audio = audioRef.current;
        if (!audio) return;

        if (isPlaying) {
            audio.pause();
            setIsPlaying(false);
        } else {
            audio.play().catch(() => {
                // 브라우저 자동재생 정책으로 실패 시 무시
            });
            setIsPlaying(true);
        }
    }

    function handleVolumeChange(e) {
        const newVolume = Number(e.target.value);
        setVolume(newVolume);
        if (audioRef.current) {
            audioRef.current.volume = newVolume;
        }
    }

    // audio 태그: 실제 사용 시 src에 음악 파일 경로를 넣어주세요
    // 예: src="/music/bgm.mp3" 또는 외부 URL
    return (
        <div style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            background: "#1e1e2e",
            color: "#fff",
            padding: "12px 16px",
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.3)",
            zIndex: 9999,
        }}>
            {/* hidden audio 태그 - useRef로 제어 */}
            <audio
                ref={audioRef}
                src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
                loop
                preload="none"
            />

            {/* 재생/정지 버튼 */}
            <button
                onClick={togglePlay}
                style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "24px",
                    lineHeight: 1,
                    padding: "0",
                }}
                aria-label={isPlaying ? "음악 정지" : "음악 재생"}
            >
                {isPlaying ? "⏸" : "▶️"}
            </button>

            {/* 재생 상태 표시 */}
            <span style={{ fontSize: "13px", minWidth: "80px" }}>
                {isPlaying ? "🎵 재생 중" : "음악 꺼짐"}
            </span>

            {/* 볼륨 슬라이더 */}
            <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={handleVolumeChange}
                style={{ width: "80px", cursor: "pointer" }}
                aria-label="볼륨 조절"
            />
            <span style={{ fontSize: "12px" }}>🔊</span>
        </div>
    );
}

function LinkButtonPageApp() {
    const navigate = useNavigate();

    return (
        <div>
            <h1>App 목록</h1>
            <ul>
                <li>
                    <Link to="/counterapp">CounterApp</Link>
                </li>
                <li>
                    <Link to="/todolistapp">TodoListApp</Link>
                </li>
                <li>
                    <button onClick={() => navigate("/counterapp")}>CounterApp</button>
                </li>
                <li>
                    <button onClick={() => navigate("/todolistapp")}>TodoListApp</button>
                </li>
            </ul>
        </div>
    )
}

export default function RouterApp() {
    return (
        <BrowserRouter>
            {/* 시계 - 우측 상단 고정 */}
            <Clock />
            {/* 배경음악 플레이어 - 우측 하단 고정 */}
            <MusicPlayer />

            <Routes>
                <Route path="/" element={<LinkButtonPageApp />} />
                <Route path="/counterapp" element={<CounterApp />} />
                <Route path="/todolistapp" element={<TodoListApp />} />
            </Routes>
        </BrowserRouter>
    )
}