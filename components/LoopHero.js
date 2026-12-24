'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { KitDefs, Resistor, WIRE } from './Kit';
import { makeRope, ropePath, stepRope } from '../lib/rope';

// Lesson one, live: a circuit does nothing until its loop is complete.
// Drag the yellow wire into any hole. The board behaves like a real one: the five
// holes in a column share a strip of metal, and the long rails run sideways.
const REST = [424, 566];
const SOCKET = [454, 316];
const GND = [182, 494];
const TOP = [244, 268, 292, 316, 340];
const LOW = [384, 408, 432, 456, 480];

const holes = [];
for (let c = 0; c < 19; c++) for (const y of [176, 200, ...TOP, ...LOW]) holes.push([214 + c * 24, y]);
const taken = new Set(['406-268', '454-268', '310-292', '406-292', '310-340']);

// Which strip of metal is under this hole, and what happens if ground goes there?
function strip([x, y]) {
  if (y <= 200) return { x: 205, y: y - 9, w: 452, h: 18, lit: false, say: 'That’s a rail. Its metal runs sideways and never touches the LED. Try closer to the LED’s legs.' };
  const rows = y <= 340 ? TOP : LOW;
  const s = { x: x - 9, y: rows[0] - 9, w: 18, h: 114, lit: false };
  if (rows === TOP && x === 454) return { ...s, lit: true, say: 'You closed the loop, so electricity flows through the LED. These five holes share one strip of metal, so any free one works.' };
  if (rows === TOP && x === 406) return { ...s, say: 'That’s the LED’s other leg. The electricity goes around the LED instead of through it.' };
  return { ...s, say: 'Not that one. These five holes share a strip of metal, but the LED isn’t on it.' };
}

const wireEnd = ([x, y]) => [x, y + 46];
const settled = (at) => { const r = makeRope(GND, wireEnd(at)); for (let i = 0; i < 260; i++) stepRope(r, wireEnd(at)); return r; };
const restPath = ropePath(settled(REST));
const RED = 'M206 494C206 440 310 440 310 372';

export default function LoopHero() {
  const [hole, setHole] = useState(null);
  const [held, setHeld] = useState(false);
  const under = hole && strip(hole);
  const lit = Boolean(under?.lit);
  const svg = useRef(null);
  const plug = useRef(null);
  const wire = useRef(null);
  const s = useRef({ x: REST[0], y: REST[1], vx: 0, vy: 0, tx: REST[0], ty: REST[1], raf: 0, held: false, rope: null });

  const draw = useCallback(() => {
    const p = s.current;
    const d = ropePath(p.rope);
    for (const line of wire.current.children) line.setAttribute('d', d);
    plug.current?.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
  }, []);

  const run = useCallback(() => {
    const p = s.current;
    p.rope ||= settled(REST);
    cancelAnimationFrame(p.raf);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      p.x = p.tx; p.y = p.ty; p.rope = settled([p.x, p.y]); draw();
      return;
    }
    let last = performance.now();
    let spare = 0;
    const step = (now) => {
      // Fixed physics steps, so the wire feels the same on a 60 Hz laptop and a 120 Hz phone.
      spare += Math.min(50, now - last); last = now;
      let moving = 1;
      while (spare >= 1000 / 60) {
        spare -= 1000 / 60;
        const k = p.held ? 0.42 : 0.14;
        const damp = p.held ? 0.52 : 0.74;
        p.vx = (p.vx + (p.tx - p.x) * k) * damp;
        p.vy = (p.vy + (p.ty - p.y) * k) * damp;
        p.x += p.vx; p.y += p.vy;
        moving = stepRope(p.rope, wireEnd([p.x, p.y])) + Math.abs(p.vx) + Math.abs(p.vy);
      }
      draw();
      if (p.held || moving > 0.35) p.raf = requestAnimationFrame(step);
    };
    p.raf = requestAnimationFrame(step);
  }, [draw]);

  const go = useCallback((to) => {
    const [tx, ty] = to || REST;
    Object.assign(s.current, { tx, ty, held: false });
    setHole(to); setHeld(false); run();
  }, [run]);

  useEffect(() => {
    document.documentElement.toggleAttribute('data-lit', lit);
    return () => document.documentElement.removeAttribute('data-lit');
  }, [lit]);
  useEffect(() => () => cancelAnimationFrame(s.current.raf), []);

  const move = (e) => {
    if (!s.current.held) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current.getScreenCTM().inverse());
    s.current.tx = Math.max(214, Math.min(660, p.x));
    s.current.ty = Math.max(172, Math.min(600, p.y - 24));
  };
  const down = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    s.current.held = true; setHeld(true); setHole(null);
    move(e); run();
  };
  const up = () => {
    if (!s.current.held) return;
    const { tx, ty } = s.current;
    let best = null;
    let near = 34;
    for (const h of holes) {
      const d = Math.hypot(tx - h[0], ty - h[1]);
      if (d < near && !taken.has(h.join('-'))) { near = d; best = h; }
    }
    go(best);
  };

  const block = (y, rows) => <rect transform={`translate(202 ${y - 12})`} width="456" height={rows * 24} fill="url(#hero-holes24)" />;

  return (
    <div className={`loop ${under ? 'is-in' : ''} ${lit ? 'is-lit' : ''} ${held ? 'is-held' : ''}`}>
      <p className="loop-ask">{lit ? 'You just closed your first circuit.' : 'Can you make it light up?'}</p>
      <svg ref={svg} viewBox="0 56 700 640" role="img" aria-label={lit ? 'The circuit is complete and the LED is on.' : 'An Arduino and a breadboard. One wire is unplugged, so the LED is off.'}>
        <KitDefs id="hero" />
        <defs>
          <pattern id="hero-holes24" width="24" height="24" patternUnits="userSpaceOnUse"><rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="#C8CEDA" /><rect x="8" y="8" width="8" height="8" rx="1" fill="#434C60" /></pattern>
          <radialGradient id="hero-light" gradientUnits="userSpaceOnUse" cx="430" cy="150" r="420"><stop stopColor="#FFE58A" stopOpacity=".75" /><stop offset=".22" stopColor="#FFD23F" stopOpacity=".34" /><stop offset=".55" stopColor="#FFD23F" stopOpacity=".08" /><stop offset="1" stopColor="#0B1222" stopOpacity=".42" /></radialGradient>
          <radialGradient id="hero-halo" gradientUnits="userSpaceOnUse" cx="430" cy="136" r="330"><stop stopColor="#FFE58A" stopOpacity=".6" /><stop offset=".3" stopColor="#FFD23F" stopOpacity=".22" /><stop offset="1" stopColor="#FFD23F" stopOpacity="0" /></radialGradient>
          <linearGradient id="hero-dome" x1="0" x2="1"><stop stopColor="#8F6E1C" /><stop offset=".28" stopColor="#D9B34C" /><stop offset=".62" stopColor="#A98428" /><stop offset="1" stopColor="#664C0C" /></linearGradient>
          <radialGradient id="hero-hot" cx=".5" cy=".62" r=".8"><stop stopColor="#FFFFFF" /><stop offset=".4" stopColor="#FFF1B0" /><stop offset="1" stopColor="#FFCB2E" /></radialGradient>
        </defs>
        <circle className="halo" cx="430" cy="136" r="330" fill="url(#hero-halo)" />

        {/* Breadboard */}
        <rect x="190" y="160" width="482" height="356" rx="12" fill="#060B16" opacity=".5" />
        <rect x="190" y="154" width="482" height="358" rx="11" fill="#9AA4B8" /><rect x="190" y="150" width="482" height="354" rx="11" fill="url(#hero-face)" />
        <g strokeWidth="3"><path d="M206 160h450" stroke="#D3263A" /><path d="M206 217h450" stroke="#2F6FDE" /></g>
        <rect x="190" y="354" width="482" height="16" fill="url(#hero-groove)" />
        {block(176, 2)}{block(244, 5)}{block(384, 5)}
        {under && <rect className="metal" key={hole.join()} x={under.x} y={under.y} width={under.w} height={under.h} rx="4" />}

        {/* The Uno's power side */}
        <g>
          <rect x="16" y="516" width="346" height="176" rx="10" fill="#0D3568" /><rect x="16" y="508" width="346" height="178" rx="10" fill="url(#hero-pcb)" />
          {[[34, 3], [122, 6]].map(([x, n]) => <g key={x}><rect x={x} y="511" width={n * 24} height="26" rx="2" fill="#1B212E" />{Array.from({ length: n }, (_, i) => <rect key={i} x={x + 7.5 + i * 24} y="519" width="9" height="9" rx="1" fill="#59637A" />)}</g>)}
          <g fill="#EAF2FD" fontSize="13" fontFamily="var(--mono)" fontWeight="600" textAnchor="middle"><text x="134" y="555">VIN</text><text x="170" y="555">GND</text><text x="207" y="555">5V</text></g>
          <g fill="url(#hero-metal)">{Array.from({ length: 11 }, (_, i) => <g key={i}><rect x={72 + i * 24} y="588" width="10" height="10" /><rect x={72 + i * 24} y="654" width="10" height="10" /></g>)}</g>
          <rect x="60" y="597" width="272" height="58" rx="4" fill="url(#hero-black)" />
          <circle cx="330" cy="566" r="15" fill="#8DF7A2" opacity=".25" /><rect x="323" y="562" width="14" height="8" rx="2" fill="#8DF7A2" />
        </g>

        {/* 5V, through the resistor, to the LED */}
        <g fill="none" strokeLinecap="round"><path d={RED} stroke="#060B16" strokeOpacity=".3" strokeWidth="11" transform="translate(5 9)" /><path d={RED} stroke={WIRE.red} strokeWidth="11" /><path d={RED} stroke="#FFFFFF" strokeOpacity=".35" strokeWidth="3" transform="translate(-2 -2)" /><path d={RED} className="flow" /></g>
        <g fill="#1B212E"><rect x="199" y="492" width="14" height="32" rx="3" /><rect x="303" y="342" width="14" height="34" rx="3" /></g>
        <g transform="translate(358 292) rotate(-90) scale(1.2)"><Resistor id="hero" /></g>

        {/* LED, lying back so you can see both legs */}
        <g>
          <path d="M408 206v66M456 206v66" stroke="#14213D" strokeOpacity=".22" strokeWidth="6" transform="translate(4 6)" />
          <path d="M406 200v68M454 200v68" stroke="#A7B0C1" strokeWidth="6.5" strokeLinecap="round" /><path d="M405 200v68M453 200v68" stroke="#E8ECF3" strokeWidth="2" strokeLinecap="round" />
          <path d="M380 184v-50a50 50 0 0 1 100 0v50z" fill="#060B16" opacity=".22" transform="translate(6 10)" />
          <path d="M380 180v-46a50 50 0 0 1 100 0v46z" fill="url(#hero-dome)" />
          <g className="led-guts" fill="#5B4309" opacity=".55"><path d="M402 180v-34l18-14h10v20l-8 6v22zM440 180v-26l8-8v34z" /></g>
          <path className="hot" d="M380 180v-46a50 50 0 0 1 100 0v46z" fill="url(#hero-hot)" />
          <path d="M394 166v-30a37 37 0 0 1 20-33" fill="none" stroke="#FFFFFF" strokeOpacity=".65" strokeWidth="6" strokeLinecap="round" />
          <rect x="370" y="178" width="120" height="24" rx="5" fill="url(#hero-dome)" /><rect className="hot" x="370" y="178" width="120" height="24" rx="5" fill="#FFC21A" /><path d="M374 182h112" stroke="#FFFFFF" strokeOpacity=".4" strokeWidth="2.5" />
        </g>

        {/* The room is dark until you light it */}
        <g className="room"><rect x="190" y="150" width="482" height="362" rx="11" fill="#0B1222" /><rect x="16" y="508" width="346" height="184" rx="10" fill="#0B1222" /></g>
        <g className="cast"><rect x="190" y="150" width="482" height="362" rx="11" fill="url(#hero-light)" /><rect x="16" y="508" width="346" height="184" rx="10" fill="url(#hero-light)" /></g>

        <g className="socket"><circle cx="454" cy="316" r="13" /><circle cx="454" cy="316" r="13" className="socket-ping" /></g>

        {/* The loose wire */}
        <g ref={wire} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={restPath} stroke="#060B16" strokeOpacity=".34" strokeWidth="11" transform="translate(6 11)" />
          <path d={restPath} stroke="#F2B90D" strokeWidth="11" />
          <path d={restPath} stroke="#FFF3C4" strokeOpacity=".7" strokeWidth="3" transform="translate(-2 -2)" />
          <path d={restPath} className="flow" />
        </g>
        <rect x="175" y="492" width="14" height="32" rx="3" fill="#1B212E" />
        <g ref={plug} transform={`translate(${REST[0]} ${REST[1]})`} className="plug" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <circle cx="0" cy="22" r="48" fill="transparent" />
          <rect x="-3" y="-4" width="6" height="20" rx="2" fill="#C9CFDA" />
          <rect className="plug-body" x="-10" y="10" width="20" height="40" rx="4" fill="#1B212E" /><rect x="-6" y="14" width="4" height="30" rx="2" fill="#FFFFFF" opacity=".18" />
        </g>
      </svg>
      <div className="loop-say">
        <button type="button" className="btn btn-power" onClick={() => go(lit ? null : SOCKET)}>{lit ? 'Unplug it' : under ? 'Show me where' : 'Plug in the wire'}</button>
        <p aria-live="polite">{under ? under.say : 'The board has power, but one wire is loose. Drag it into a hole.'}</p>
      </div>
    </div>
  );
}
