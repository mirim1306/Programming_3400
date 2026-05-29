import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom"
import { useRef, useState } from "react"
import CounterApp from "./CounterApp"
import TodoListApp from "./TodoListApp"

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
                src="../music/leberch-soft-soft-music-522730.mp3"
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
            {/* 배경음악 플레이어 - 모든 페이지에서 유지됨 */}
            <MusicPlayer />

            <Routes>
                <Route path="/" element={<LinkButtonPageApp />} />
                <Route path="/counterapp" element={<CounterApp />} />
                <Route path="/todolistapp" element={<TodoListApp />} />
            </Routes>
        </BrowserRouter>
    )
}