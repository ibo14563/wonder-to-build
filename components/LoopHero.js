'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

// Lesson one, live: a circuit does nothing until its loop is complete.
// Drag the yellow wire to the LED's empty hole, or press the button.
const REST = { x: 424, y: 520 };
const SOCKET = { x: 454, y: 316 };

const holes = [];
for (let c = 0; c < 19; c++) for (const y of [176, 200, 244, 268, 292, 316, 340, 384, 408, 432]) holes.push([214 + c * 24, y]);

const wirePath = ({ x, y }) => `M206 474C206 384 ${x - 84} ${y - 70} ${x - 68} ${y + 46}S${x} ${y + 132} ${x} ${y + 40}`;

export default function LoopHero() {
  const [lit, setLit] = useState(false);
  const [held, setHeld] = useState(false);
  const svg = useRef(null);
  const wire = useRef(null);
  const flow = useRef(null);
  const plug = useRef(null);
  const s = useRef({ x: REST.x, y: REST.y, vx: 0, vy: 0, tx: REST.x, ty: REST.y, raf: 0, held: false });

  const draw = useCallback(() => {
    const p = s.current;
    const d = wirePath(p);
    wire.current?.setAttribute('d', d);
    flow.current?.setAttribute('d', d);
    plug.current?.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
  }, []);

  // A small spring, so the wire has weight.
  const run = useCallback(() => {
    const p = s.current;
    cancelAnimationFrame(p.raf);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { p.x = p.tx; p.y = p.ty; draw(); return; }
    const step = () => {
      const k = p.held ? 0.34 : 0.11;
      const damp = p.held ? 0.55 : 0.78;
      p.vx = (p.vx + (p.tx - p.x) * k) * damp;
      p.vy = (p.vy + (p.ty - p.y) * k) * damp;
      p.x += p.vx; p.y += p.vy;
      draw();
      if (p.held || Math.abs(p.vx) + Math.abs(p.vy) + Math.abs(p.tx - p.x) + Math.abs(p.ty - p.y) > 0.3) p.raf = requestAnimationFrame(step);
      else { p.x = p.tx; p.y = p.ty; p.vx = p.vy = 0; draw(); }
    };
    p.raf = requestAnimationFrame(step);
  }, [draw]);

  const go = useCallback((on) => {
    const t = on ? SOCKET : REST;
    Object.assign(s.current, { tx: t.x, ty: t.y, held: false });
    setLit(on); setHeld(false); run();
  }, [run]);

  useEffect(() => {
    document.documentElement.toggleAttribute('data-lit', lit);
    return () => document.documentElement.removeAttribute('data-lit');
  }, [lit]);
  useEffect(() => () => cancelAnimationFrame(s.current.raf), []);

  const point = (e) => {
    const m = svg.current.getScreenCTM().inverse();
    return new DOMPoint(e.clientX, e.clientY).matrixTransform(m);
  };
  const down = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    s.current.held = true; setHeld(true); setLit(false);
    move(e); run();
  };
  const move = (e) => {
    if (!s.current.held) return;
    const p = point(e);
    s.current.tx = Math.max(230, Math.min(660, p.x));
    s.current.ty = Math.max(230, Math.min(560, p.y - 24));
  };
  const up = () => {
    if (!s.current.held) return;
    const { tx, ty } = s.current;
    go(Math.hypot(tx - SOCKET.x, ty - SOCKET.y) < 62);
  };

  return (
    <div className={`loop ${lit ? 'is-lit' : ''} ${held ? 'is-held' : ''}`}>
      <svg ref={svg} viewBox="0 0 700 660" role="img" aria-label={lit ? 'The circuit is complete and the LED is on.' : 'An Arduino and a breadboard. One wire is unplugged, so the LED is off.'}>
        <g className="glow"><circle cx="430" cy="136" r="186" /><circle cx="430" cy="136" r="138" /><circle cx="430" cy="136" r="92" /></g>

        <rect x="190" y="150" width="482" height="308" rx="18" fill="#F3EFE7" />
        <path d="M208 162h446" stroke="#C1121F" strokeWidth="3" /><path d="M208 214h446" stroke="#2F6FDE" strokeWidth="3" />
        <rect x="190" y="354" width="482" height="16" fill="#E6DFD3" />
        {holes.map(([x, y]) => <rect key={`${x}-${y}`} x={x - 3.5} y={y - 3.5} width="7" height="7" rx="1.5" fill="#B9AFA0" />)}

        {/* 5V wire and resistor */}
        <path d="M130 474C130 330 262 236 310 292" className="w-red" />
        <path d="M130 474C130 330 262 236 310 292" className="flow" />
        <path d="M310 292H406" stroke="#8791A5" strokeWidth="4" />
        <g transform="translate(330 281)"><rect width="56" height="22" rx="9" fill="#E3C48F" /><rect x="11" width="6" height="22" fill="#7A3E12" /><rect x="22" width="6" height="22" fill="#14213D" /><rect x="33" width="6" height="22" fill="#C1121F" /></g>

        {/* LED */}
        <path d="M406 196v72M454 196v72" stroke="#8791A5" strokeWidth="6" strokeLinecap="round" />
        <path d="M382 178v-46a48 48 0 0 1 96 0v46z" className="dome" />
        <path d="M398 150v-20a31 31 0 0 1 14-26" fill="none" stroke="#FFFDF9" strokeOpacity=".55" strokeWidth="7" strokeLinecap="round" />
        <rect x="372" y="176" width="116" height="22" rx="8" className="rim" />

        <g className="socket"><circle cx="454" cy="316" r="13" /><circle cx="454" cy="316" r="13" className="ping" /></g>

        {/* Arduino */}
        <g>
          <rect x="16" y="462" width="318" height="172" rx="16" fill="#2F6FDE" />
          <rect x="0" y="500" width="62" height="56" rx="6" fill="#C9CFDA" /><rect x="0" y="592" width="46" height="34" rx="5" fill="#0C1428" />
          <rect x="96" y="466" width="222" height="22" rx="4" fill="#0C1428" />
          {Array.from({ length: 9 }, (_, i) => <rect key={i} x={106 + i * 23.5} y="473" width="8" height="8" rx="1.5" fill="#53607A" />)}
          <text x="130" y="510" className="pin">5V</text><text x="206" y="510" className="pin">GND</text>
          <rect x="150" y="556" width="150" height="38" rx="5" fill="#0C1428" />
          <text x="96" y="540" className="board">Arduino Uno</text>
          <circle cx="116" cy="576" r="7" className="power" />
        </g>

        {/* The loose wire */}
        <path ref={wire} d={wirePath(REST)} className="w-sun" />
        <path ref={flow} d={wirePath(REST)} className="flow" />
        <g ref={plug} transform={`translate(${REST.x} ${REST.y})`} className="plug" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <circle cx="0" cy="22" r="46" fill="transparent" />
          <rect x="-3" y="-4" width="6" height="18" fill="#C9CFDA" />
          <rect x="-10" y="8" width="20" height="38" rx="5" fill="#0C1428" stroke="#FFFDF9" strokeWidth="2.5" />
        </g>
      </svg>
      <div className="loop-say">
        <button type="button" className="btn btn-sun" aria-pressed={lit} onClick={() => go(!lit)}>{lit ? 'Unplug it' : 'Plug in the wire'}</button>
        <p aria-live="polite">{lit ? 'The loop is complete, so the light comes on. That’s your first lesson.' : 'One wire is loose. No complete path, no power.'}</p>
      </div>
    </div>
  );
}
