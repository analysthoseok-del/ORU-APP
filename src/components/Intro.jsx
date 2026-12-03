import { useEffect, useRef, useState } from 'react';

const GOLD = ['#7E5E2C', '#E9D6A2', '#B28E55', '#F1E2B8', '#8A6A35'];

/** Shared champagne-gold gradient stops. */
function GoldStops() {
  return GOLD.map((c, i) => <stop key={c} offset={i / (GOLD.length - 1)} stopColor={c} />);
}

/** One lacquered door leaf (110 × 300) with gold inlay and 꽃살 lattice. */
function DoorArt({ side }) {
  const id = (k) => `${k}-${side}`;
  const left = side === 'l';
  const hx = left ? 94 : 16;
  return (
    <svg viewBox="0 0 110 300" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={id('lac')} x1="0" x2="1">
          <stop offset="0" stopColor={left ? '#1E0709' : '#5C181D'} />
          <stop offset=".55" stopColor="#3E1013" />
          <stop offset="1" stopColor={left ? '#5C181D' : '#1E0709'} />
        </linearGradient>
        <linearGradient id={id('sheen')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".42" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".09" />
          <stop offset=".58" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id('gold')} x1="0" y1="0" x2="1" y2="1"><GoldStops /></linearGradient>
        <pattern id={id('lattice')} width="11" height="11" patternUnits="userSpaceOnUse">
          <path d="M0 0L11 11M11 0L0 11" stroke="#CFB27A" strokeOpacity=".55" strokeWidth=".6" />
          <path d="M5.5 3.6L7.4 5.5 5.5 7.4 3.6 5.5Z" fill="#D9BE84" fillOpacity=".7" />
        </pattern>
      </defs>
      <rect width="110" height="300" fill={`url(#${id('lac')})`} />
      <rect x="4" y="4" width="102" height="292" fill="none" stroke={`url(#${id('gold')})`} strokeWidth="1.1" />
      {/* upper lattice panel */}
      <rect x="13" y="18" width="84" height="104" fill="#1A0608" />
      <rect x="13" y="18" width="84" height="104" fill={`url(#${id('lattice')})`} />
      <rect x="13" y="18" width="84" height="104" fill="none" stroke={`url(#${id('gold')})`} strokeWidth="1.2" />
      <rect x="17" y="22" width="76" height="96" fill="none" stroke="#C8A96A" strokeOpacity=".45" strokeWidth=".5" />
      {/* middle rail */}
      <line x1="13" y1="130" x2="97" y2="130" stroke="#C8A96A" strokeOpacity=".6" strokeWidth=".6" />
      <line x1="13" y1="176" x2="97" y2="176" stroke="#C8A96A" strokeOpacity=".6" strokeWidth=".6" />
      <circle cx={hx} cy="150" r="6.5" fill={`url(#${id('gold')})`} />
      <circle cx={hx} cy="150" r="2.2" fill="#3E1013" />
      <circle cx={hx} cy="161" r="8.5" fill="none" stroke={`url(#${id('gold')})`} strokeWidth="1.6" />
      {/* lower panel with medallion */}
      <rect x="13" y="186" width="84" height="96" fill="none" stroke={`url(#${id('gold')})`} strokeWidth="1.2" />
      <rect x="17" y="190" width="76" height="88" fill="none" stroke="#C8A96A" strokeOpacity=".45" strokeWidth=".5" />
      <circle cx="55" cy="234" r="15" fill="none" stroke="#C8A96A" strokeOpacity=".75" strokeWidth=".8" />
      <path d="M55 222L67 234 55 246 43 234Z" fill="none" stroke="#D9BE84" strokeWidth=".8" />
      <circle cx="55" cy="234" r="2.4" fill={`url(#${id('gold')})`} />
      {[19, 37, 55, 73, 91].map((x) => (
        <g key={x}><circle cx={x} cy="11" r="1.7" fill={`url(#${id('gold')})`} /><circle cx={x} cy="289" r="1.7" fill={`url(#${id('gold')})`} /></g>
      ))}
      <line x1={left ? 109.5 : 0.5} y1="0" x2={left ? 109.5 : 0.5} y2="300" stroke="#F1E2B8" strokeOpacity=".25" />
      <rect width="110" height="300" fill={`url(#${id('sheen')})`} />
    </svg>
  );
}

/** Roof, 단청 band, lacquered pillars and stone base. Doorway (70–290 × 175–474) stays open. */
function GateFrame() {
  const rafters = [];
  for (let x = 26; x <= 334; x += 11) rafters.push(<circle key={x} cx={x} cy="143" r="3.4" fill="#25302B" stroke="#C8A96A" strokeOpacity=".7" strokeWidth=".7" />);
  const tiles = [];
  for (let x = 62; x <= 298; x += 9) tiles.push(<line key={x} x1={180 + (x - 180) * 0.62} y1="68" x2={x} y2="113" stroke="#3A413E" strokeWidth=".8" strokeOpacity=".8" />);
  return (
    <svg className="gate-frame" viewBox="0 0 360 520" aria-hidden="true">
      <defs>
        <linearGradient id="g-gold" x1="0" y1="0" x2="1" y2="1"><GoldStops /></linearGradient>
        <linearGradient id="g-roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2C3331" /><stop offset="1" stopColor="#131716" /></linearGradient>
        <linearGradient id="g-rim" x1="0" x2="1">
          <stop offset="0" stopColor="#E9D6A2" stopOpacity="0" /><stop offset=".5" stopColor="#E9D6A2" stopOpacity=".75" /><stop offset="1" stopColor="#E9D6A2" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="g-pillar" x1="0" x2="1">
          <stop offset="0" stopColor="#1E0709" /><stop offset=".42" stopColor="#5C181D" /><stop offset=".55" stopColor="#6E2227" /><stop offset="1" stopColor="#1E0709" />
        </linearGradient>
        <linearGradient id="g-stone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8C8475" /><stop offset="1" stopColor="#5B554C" /></linearGradient>
        <pattern id="g-band" width="20" height="18" patternUnits="userSpaceOnUse">
          <rect width="20" height="18" fill="#33493F" />
          <path d="M10 3L17 9 10 15 3 9Z" fill="none" stroke="#CDB27A" strokeWidth=".7" />
          <circle cx="10" cy="9" r="1.4" fill="#CDB27A" />
          <path d="M0 .6H20M0 17.4H20" stroke="#CDB27A" strokeWidth=".8" />
        </pattern>
      </defs>
      {/* roof */}
      <path d="M42 116C96 80 140 68 180 66C220 68 264 80 318 116Z" fill="url(#g-roof)" />
      {tiles}
      <path d="M108 70C140 61 220 61 252 70" fill="none" stroke="#0F1211" strokeWidth="6" strokeLinecap="round" />
      <path d="M108 70q-6-1-9-7M252 70q6-1 9-7" fill="none" stroke="#0F1211" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M-20 94C18 120 56 114 80 114H280C304 114 342 120 380 94L364 125C332 139 302 138 286 138H74C58 138 28 139-4 125Z" fill="#191D1C" />
      <path d="M-20 94C18 120 56 114 80 114H280C304 114 342 120 380 94" fill="none" stroke="url(#g-rim)" strokeWidth="1.1" />
      {rafters}
      {/* 단청 band, lintel, plaque */}
      <rect x="40" y="149" width="280" height="18" fill="url(#g-band)" />
      <rect x="50" y="167" width="260" height="8" fill="url(#g-pillar)" />
      <line x1="50" y1="175" x2="310" y2="175" stroke="url(#g-gold)" strokeWidth="1" />
      <rect x="148" y="121" width="64" height="34" rx="2" fill="#100C0B" stroke="url(#g-gold)" strokeWidth="1.5" />
      <rect x="152" y="125" width="56" height="26" fill="none" stroke="#C8A96A" strokeOpacity=".5" strokeWidth=".5" />
      <text x="180" y="144" textAnchor="middle" fontSize="15" fontWeight="600" letterSpacing="4" fill="url(#g-gold)" fontFamily="'Oru Cormorant', 'Cormorant Garamond', Didot, Georgia, serif">ORU</text>
      {/* pillars */}
      {[44, 290].map((x) => (
        <g key={x}>
          <rect x={x} y="170" width="26" height="304" fill="url(#g-pillar)" />
          <rect x={x - 3} y="168" width="32" height="6" fill="url(#g-gold)" />
          <rect x={x - 2} y="464" width="30" height="4" fill="url(#g-gold)" />
        </g>
      ))}
      {/* stone base */}
      <rect x="22" y="474" width="316" height="16" fill="url(#g-stone)" />
      <line x1="22" y1="474.5" x2="338" y2="474.5" stroke="#C9BEA6" strokeOpacity=".6" />
      <rect x="6" y="490" width="348" height="14" fill="#6A6358" />
      <line x1="6" y1="490.5" x2="354" y2="490.5" stroke="#A89E8A" strokeOpacity=".45" />
      <rect x="-16" y="504" width="392" height="16" fill="#544E46" />
      <line x1="-16" y1="504.5" x2="376" y2="504.5" stroke="#948A78" strokeOpacity=".4" />
    </svg>
  );
}

/**
 * Opening scene: a lacquered palace gate swings inward, light pours out and the
 * camera moves through the gate into the app. Tap anywhere to skip.
 */
export default function Intro({ onDone }) {
  const [leaving, setLeaving] = useState(false);
  const [waiting, setWaiting] = useState(true);
  const done = useRef(false);
  const el = useRef(null);
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const finish = () => { if (!done.current) { done.current = true; onDone(); } };

  // Hold the scene on its first frame until the page is actually on screen
  // (a background tab or a hidden panel would otherwise play it unseen).
  useEffect(() => {
    let raf = 0;
    let t = 0;
    const tick = () => {
      const box = el.current;
      if (box && !document.hidden && box.offsetWidth > 0 && box.offsetHeight > 0) {
        setWaiting(false);
        t = setTimeout(finish, reduce ? 4000 : 8000); // safety net; normally ends on animationend
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); clearTimeout(t); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const skip = () => { if (leaving) return; setLeaving(true); setTimeout(finish, 350); };
  const onEnd = (e) => { if (e.target === e.currentTarget && e.animationName === 'introOut') finish(); };

  return (
    <div ref={el} className={`intro${reduce ? ' reduce' : ''}${waiting ? ' wait' : ''}${leaving ? ' leaving' : ''}`}
      onClick={skip} onAnimationEnd={onEnd} role="presentation">
      <div className="intro-scene">
        <div className="intro-moon" />
        <div className="intro-stars" />
        <div className="gate">
          <div className="gate-light">
            <div className="gate-rays" />
            <div className="gate-dust" />
            <div className="gate-logo">
              <span>나만을 위한</span>
              <b>Ritual</b>
              <i />
            </div>
          </div>
          <div className="door l"><DoorArt side="l" /></div>
          <div className="door r"><DoorArt side="r" /></div>
          <div className="gate-seam" />
          <GateFrame />
          <div className="gate-spill" />
        </div>
      </div>
      <div className="intro-bloom" />
      <p className="intro-cap">오늘의 나에게로 들어가는 문</p>
      <button className="intro-skip" onClick={(e) => { e.stopPropagation(); skip(); }}>건너뛰기</button>
    </div>
  );
}
