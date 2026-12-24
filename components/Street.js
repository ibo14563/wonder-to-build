'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

// One evening on a street in Duhok, from 4 pm to 10 pm. `at` is minutes after 4 pm.
// `x` is where the invention stands in the picture (0 to 2172), `box` is its circuit board.
const things = [
  { id: 'lamp', at: 90, x: 330, box: [230, 420, 43, 56], name: 'Street lamp', text: 'It sensed the dark and switched itself on.' },
  { id: 'bin', at: 145, x: 590, box: [578, 600, 60, 44], name: 'Smart bin', text: 'It sensed a hand coming and lifted its own lid.' },
  { id: 'park', at: 205, x: 1130, box: [1199, 580, 84, 51], name: 'Parking sensor', text: 'It measured the gap and warned the driver in time.' },
  { id: 'cross', at: 265, x: 1480, box: [1358, 440, 45, 53], name: 'Crossing', text: 'He pressed the button, and now it’s their turn to cross.' },
  { id: 'tank', at: 325, x: 1880, box: [1846, 317, 56, 43], name: 'Water tank', text: 'It shows how full it is, so nobody climbs up to check.' },
];
const END = 360;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const clock = (m) => `${4 + Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
const set = (name) => [1400, 2172, 3000].map((w) => `/images/street/${name}-${w}.webp ${w}w`).join(', ');

export default function Street() {
  const [m, setM] = useState(0);
  const [mine, setMine] = useState(false);
  const [playing, setPlaying] = useState(false);
  const root = useRef(null);
  const view = useRef(null);
  const raf = useRef(0);
  const played = useRef(false);

  const dark = Math.max(0, Math.min(1, (m - 25) / 70));
  const now = [...things].reverse().find((t) => m >= t.at);
  const id = now?.id;
  const x = now?.x;

  // Slide the clock to a time, at a readable pace.
  const run = useCallback((from, to, ms) => {
    cancelAnimationFrame(raf.current);
    let last = performance.now();
    let gone = 0;
    const step = (t) => {
      gone += Math.min(100, Math.max(0, t - last)); last = t;
      const p = Math.min(1, gone / ms);
      setM(Math.round(from + (to - from) * p));
      if (p < 1) raf.current = requestAnimationFrame(step); else setPlaying(false);
    };
    raf.current = requestAnimationFrame(step);
  }, []);
  const take = () => { played.current = true; cancelAnimationFrame(raf.current); setMine(true); setPlaying(false); };
  const evening = useCallback((from) => { played.current = true; setPlaying(true); run(from, END, ((END - from) / END) * 13000); }, [run]);
  const go = (to) => { take(); if (calm()) setM(to); else run(m, to, 700); };

  // The first time the street comes into view, the evening plays once by itself.
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || played.current) return;
      played.current = true;
      if (!calm()) evening(0);
    }, { threshold: 0.6 });
    o.observe(view.current);
    return () => { o.disconnect(); cancelAnimationFrame(raf.current); };
  }, [evening]);

  // On a phone the street is wider than the screen, so follow the action.
  useEffect(() => {
    const v = view.current;
    if (!x || v.scrollWidth <= v.clientWidth) return;
    v.scrollTo({ left: (x / 2172) * v.scrollWidth - v.clientWidth / 2, behavior: calm() ? 'auto' : 'smooth' });
  }, [x]);

  const on = (t) => (m >= things.find((x) => x.id === t).at ? 'is-on' : '');

  return (
    <section ref={root} id="street" className={`street ${dark > 0.5 ? 'is-dark' : ''}`} style={{ '--n': dark }}>
      <div className="wrap street-head">
        <div>
          <h2>One street. Five inventions.</h2>
          <p className="lead">Each one senses something, decides, then acts. Drag the clock and watch the evening arrive.</p>
        </div>
        <div className="street-clock">
          <label htmlFor="street-time"><b aria-hidden="true">{clock(m)}</b><i aria-hidden="true"> pm</i></label>
          <button type="button" className="street-play" onClick={() => (playing ? take() : evening(m >= END ? 0 : m))}>{playing ? 'Pause' : m >= END ? 'Play again' : 'Play the evening'}</button>
          <input id="street-time" type="range" aria-label="Time of day" min="0" max={END} step="5" value={m} aria-valuetext={`${clock(m)} pm`} onPointerDown={take} onChange={(e) => { take(); setM(+e.target.value); }} />
          <p aria-live={mine ? 'polite' : 'off'}>{now ? <><strong>{now.name}.</strong> {now.text}</> : 'It’s still light. The lamp is waiting.'}</p>
        </div>
      </div>
      <div className="street-view" ref={view}>
        <div className="street-in" role="img" aria-label="A street in Duhok with a bakery, a tea stall and mountains behind. Young people have built a street lamp, a smart bin, a parking sensor, a crossing light and a water tank gauge.">
          <img src="/images/street/day-2172.webp" srcSet={set('day')} sizes="(max-width: 760px) 1080px, 100vw" alt="" width="2172" height="724" loading="lazy" />
          <img className="street-night" src="/images/street/night-2172.webp" srcSet={set('night')} sizes="(max-width: 760px) 1080px, 100vw" alt="" width="2172" height="724" loading="lazy" />
          <img className={`street-cone ${on('lamp')}`} src="/images/street/cone.webp" alt="" width="760" height="824" loading="lazy" />
          <svg viewBox="0 0 2172 724" aria-hidden="true">
            <circle className={`lit ${on('bin')}`} cx="627" cy="634.5" r="5.5" fill="#3CFA55" />
            <g className={`lit ${on('park')}`}>
              <polygon points="1125.2,577 1121,582.2 1121,593.5 1122,594.2 1122,598.5 1125,607.5 1128.2,611.8 1134.2,614.8 1145.5,613.8 1146.8,612.5 1145.8,602.2 1144.8,601.5 1144.8,595.2 1143.8,594.5 1143.8,590.2 1142.8,589.5 1142.8,585.2 1140.8,579.2 1138.5,577 1135.2,577 1134.5,576" fill="#FF3344" />
              <circle cx="1272.3" cy="620.1" r="5" fill="#FF3344" />
              <g className="pings" fill="none" stroke="#FF3344" strokeWidth="6" strokeLinecap="round"><path d="M1184 589Q1204 613 1185 637" /><path d="M1173 596Q1187 613 1174 630" /><path d="M1162 603.5Q1173 613 1162.5 623" /></g>
            </g>
            <circle className={`lit ${on('cross')}`} cx="1397" cy="361.2" r="16.5" fill="#3CFA55" />
            <g fill="#4DA3FF">{[351.5, 321, 290.2, 259.4].map((y, i) => <circle key={y} className={`lit ${on('tank')}`} style={{ transitionDelay: m >= 325 ? `${i * 160}ms` : '0ms' }} cx="1814.6" cy={y} r="12" />)}</g>
            <g className="steam" fill="none" stroke="#fff" strokeLinecap="round"><path d="M1938 500q-9-11 0-22t0-22" /><path d="M1938 500q10-12 2-24t3-22" /><path d="M1938 500q-6-10 2-20t-4-24" /></g>
            {now && <rect key={id} className="here" x={now.box[0]} y={now.box[1]} width={now.box[2]} height={now.box[3]} rx="10" />}
          </svg>
        </div>
      </div>
      <div className="street-list">
        <div className="wrap" role="group" aria-label="Jump to an invention">
          {things.map((t) => <button key={t.id} type="button" className={m >= t.at ? 'is-on' : ''} aria-pressed={id === t.id} onClick={() => go(t.at + 10)}>{t.name}</button>)}
        </div>
      </div>
    </section>
  );
}
