import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';

/**
 * Ambassador demo video shown under the character guide.
 * Plays muted on a loop; tap to pause/resume. Follows the screen's pause button too.
 * Moves without a video yet show a "coming soon" card.
 */
export default function AmbassadorVideo({ move, paused }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (paused) { v.pause(); setPlaying(false); }
    else { v.play().then(() => setPlaying(true)).catch(() => setPlaying(false)); }
  }, [paused]);

  if (!move.video) {
    return (
      <div className="amb amb-empty">
        <div className="ph"><Icon n="play" s={18} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 700 }}>앰버서더 영상 준비 중</div>
          <div className="small muted" style={{ marginTop: 2 }}>{move.n} 동작을 Oru 앰버서더가 직접 보여 드리는 영상이 곧 공개돼요</div>
        </div>
      </div>
    );
  }

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().then(() => setPlaying(true)).catch(() => {});
    else { v.pause(); setPlaying(false); }
  };

  return (
    <div className="amb">
      <div className="between">
        <div className="eyebrow">앰버서더와 함께 · 실제 동작</div>
        <span className="pill soft">반복 재생</span>
      </div>
      <button className="vbtn" onClick={toggle} aria-label={playing ? '앰버서더 영상 일시정지' : '앰버서더 영상 재생'}>
        <video ref={ref} src={move.video} poster={move.poster} autoPlay muted loop playsInline preload="auto"
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
        <span className="vstate"><Icon n={playing ? 'pause' : 'play'} s={14} />{playing ? '재생 중' : '일시정지'}</span>
      </button>
      <div className="small muted" style={{ lineHeight: 1.6 }}>
        위 캐릭터로 순서를 익히고, 앰버서더의 손 모양과 속도를 그대로 따라 해 보세요.
      </div>
    </div>
  );
}
