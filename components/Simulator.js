'use client';
import { useEffect, useRef, useState } from 'react';

// Three builds from the course, simplified. Move the world, and watch the code decide.
const builds = {
  night: {
    dare: 'Can you turn the lamp on without making it dark?',
    tab: 'Night light', session: 'Session 4', who: 'It helps anyone walking home after dark.',
    world: 'How dark is it?', lo: 'Daylight', hi: 'Night', min: 200, max: 700, start: 260, step: 5,
    knob: 'DARK_LEVEL', k0: 450, kmin: 250, kmax: 650, kstep: 50,
    on: (v, k) => v > k, read: (v) => `light = ${v}`,
    lines: (k) => [
      ['s', 'int light = analogRead(A0);'],
      ['t', ['if (light > ', k, ') {']],
      ['on', '  digitalWrite(5, HIGH);  // lamp on'],
      ['', '} else {'],
      ['off', '  digitalWrite(5, LOW);   // lamp off'],
      ['', '}'],
    ],
    say: (on, { v }) => (on ? (v <= 450 ? 'The sun didn’t move. You changed the rule.' : 'Dark enough. The lamp turns on.') : v > 450 ? 'It’s dark, but your rule says wait.' : 'Still light out. The lamp stays off.'),
  },
  park: {
    dare: 'Can you make it warn the driver sooner?',
    tab: 'Parking sensor', session: 'Session 6', who: 'It helps a driver who can’t see the wall.',
    world: 'How far is the wall?', lo: '60 cm', hi: '5 cm', min: -60, max: -5, start: -48, step: 1,
    knob: 'TOO_CLOSE', k0: 20, kmin: 10, kmax: 40, kstep: 5,
    on: (v, k) => -v < k, read: (v) => `distance = ${-v} cm`,
    lines: (k) => [
      ['s', 'int distance = readDistance();'],
      ['t', ['if (distance < ', k, ') {']],
      ['on', '  tone(8, 880);           // beep'],
      ['', '} else {'],
      ['off', '  noTone(8);              // quiet'],
      ['', '}'],
    ],
    say: (on, { v }) => (on ? (-v >= 20 ? 'You changed the rule, so the driver hears it sooner.' : 'Too close. The buzzer beeps.') : -v < 20 ? 'The wall is close, but your rule says wait.' : 'Plenty of room. It stays quiet.'),
  },
  bin: {
    dare: 'Does this bin know what a hand is?',
    tab: 'Smart bin lid', session: 'Session 6', who: 'It helps anyone with full or messy hands.',
    world: 'How close is it?', lo: 'Far', hi: 'Near', min: -40, max: -3, start: -34, step: 1,
    knob: 'WAVE', k0: 15, kmin: 5, kmax: 30, kstep: 5,
    on: (v, k) => -v < k, read: (v) => `distance = ${-v} cm`,
    lines: (k) => [
      ['s', 'int distance = readDistance();'],
      ['t', ['if (distance > 0 && distance < ', k, ') {']],
      ['on', '  lid.write(90);          // open'],
      ['', '} else {'],
      ['off', '  lid.write(0);           // closed'],
      ['', '}'],
    ],
    say: (on, { thing }) => (on ? { hand: 'A hand is near, so the lid opens. Now try the banana.', banana: 'A banana fooled it. The bin can’t see. It only measures distance.', cat: 'It opened for a cat. The bin can’t see. It only measures distance.' }[thing] : 'Nothing close enough. The lid stays shut.'),
  },
};

function Night({ v, on }) {
  const d = (v - 200) / 500;
  return (
    <svg viewBox="0 0 560 360" aria-hidden="true">
      <rect width="560" height="360" fill="#8CC8F2" /><rect width="560" height="360" fill="#14213D" opacity={0.05 + d * 0.95} />
      <circle cx={110} cy={70 + d * 330} r="34" fill="#FFD23F" />
      <g opacity={Math.max(0, d * 1.6 - 0.6)} fill="#FFFDF9"><circle cx="80" cy="60" r="3" /><circle cx="180" cy="110" r="2.5" /><circle cx="250" cy="44" r="3" /><circle cx="470" cy="70" r="2.5" /><circle cx="520" cy="130" r="3" /><path d="M486 40a24 24 0 1 0 20 38 20 20 0 0 1-20-38" /></g>
      <path d="M0 260 90 190 170 250 280 160 400 256 470 206 560 262V360H0z" fill="#2B4A6F" />
      <rect y="300" width="560" height="60" fill="#0F1A33" />
      <path d="M322 306 372 128 422 306z" fill="#FFD23F" opacity={on ? 0.55 : 0} className="fade" />
      <path d="M300 304V112a16 16 0 0 1 16-16h40" fill="none" stroke="#0C1428" strokeWidth="9" strokeLinecap="round" />
      <rect x="346" y="92" width="52" height="16" rx="5" fill="#0C1428" /><path d="M354 108h36l-6 14h-24z" fill={on ? '#FFF1A8' : '#53607A'} className="fade" />
      <g transform="translate(372 258)" fill="#C1121F"><circle cx="0" cy="-8" r="10" fill="#E3B58F" /><path d="M-11 6a11 11 0 0 1 22 0v24h-22z" /><path d="M-6 28v18M6 28v18" stroke="#FFFDF9" strokeWidth="6" strokeLinecap="round" /></g>
    </svg>
  );
}
function Park({ v, on }) {
  const x = 470 - 196 - (-v - 5) * 4.4;
  return (
    <svg viewBox="0 0 560 360" aria-hidden="true">
      <rect width="560" height="360" fill="#F3EFE7" /><rect y="284" width="560" height="76" fill="#53607A" /><path d="M20 322h420" stroke="#FFFDF9" strokeWidth="6" strokeDasharray="34 24" />
      <rect x="480" y="120" width="80" height="172" fill="#C1121F" /><path d="M480 154h80M480 188h80M480 222h80M480 256h80M520 120v34M500 154v34M540 154v34M520 188v34M500 222v34M540 222v34M520 256v36" stroke="#FFADA8" strokeWidth="3" />
      <g transform={`translate(${x} 0)`}>
        <g className={on ? 'waves on' : 'waves'} fill="none" stroke="#C1121F" strokeWidth="6" strokeLinecap="round"><path d="M52 118a34 34 0 0 1 48 0" /><path d="M38 100a54 54 0 0 1 76 0" /></g>
        <path d="M0 262v-34q2-22 26-26l22-34q8-14 26-14h40q18 0 28 14l20 32 22 6q12 4 12 20v36z" fill="#2F6FDE" />
        <path d="M60 200l14-24q4-7 12-7h8v31zM106 169h10q9 0 14 8l14 23h-38z" fill="#DCE9FB" />
        <circle cx="46" cy="264" r="24" fill="#0C1428" /><circle cx="46" cy="264" r="10" fill="#C9CFDA" /><circle cx="150" cy="264" r="24" fill="#0C1428" /><circle cx="150" cy="264" r="10" fill="#C9CFDA" />
        <rect x="190" y="220" width="8" height="16" rx="3" fill="#FFD23F" />
      </g>
    </svg>
  );
}
function Bin({ v, on, thing }) {
  const x = 60 + (40 + v) * 5.2;
  return (
    <svg viewBox="0 0 560 360" aria-hidden="true">
      <rect width="560" height="360" fill="#DDF0E1" /><rect y="312" width="560" height="48" fill="#B9DDC0" />
      <path d="M338 164h150l-16 150H354z" fill="#2A9D3F" /><path d="M376 190l6 100M413 190v100M450 190l-6 100" stroke="#1E7A30" strokeWidth="8" strokeLinecap="round" />
      <g className="lid" style={{ transform: `rotate(${on ? 68 : 0}deg)` }}><rect x="326" y="142" width="174" height="24" rx="10" fill="#14213D" /><rect x="396" y="130" width="34" height="14" rx="6" fill="#14213D" /></g>
      <rect x="322" y="196" width="22" height="34" rx="5" fill="#0C1428" /><circle cx="328" cy="206" r="4.5" fill="#C9CFDA" /><circle cx="328" cy="220" r="4.5" fill="#C9CFDA" />
      {thing === 'cat' && <g transform={`translate(${x - 8} 150)`}><path d="M-76 118q-34-6-30-46" fill="none" stroke="#14213D" strokeWidth="11" strokeLinecap="round" /><path d="M-82 162v-34q0-28 34-28h48q24 0 26 24v38h-15v-28h-62v28z" fill="#14213D" /><path d="M-6 96 2 60l16 13h16l15-13 7 34q4 34-24 35-30 0-26-33z" fill="#14213D" /><path d="M24 104q18-8 30 0-1 22-20 24-14-4-10-24z" fill="#FFFDF9" /><circle cx="22" cy="93" r="4" fill="#FFD23F" /><circle cx="42" cy="93" r="4" fill="#FFD23F" /><path d="M31 103h9l-4 6z" fill="#FFADA8" /></g>}
      {thing === 'banana' && <g transform={`translate(${x} 150)`}><rect x="-124" y="46" width="66" height="40" rx="10" fill="#2F6FDE" /><path d="M-62 50h34q16 2 16 16t-16 16h-34z" fill="#E3B58F" /><path d="M-30 40q50 42 98 10 8-5 10 2 2 8-8 17-48 40-106-12z" fill="#FFD23F" /><path d="M64 52q8-6 13-2t-3 14z" fill="#7A4A00" /><path d="M-34 42l8-6 8 9-10 9z" fill="#7A4A00" /></g>}
      {thing === 'hand' && <g transform={`translate(${x} 150)`}><rect x="-90" y="40" width="80" height="44" rx="10" fill="#C1121F" /><path d="M-16 42h34q20 0 30 8l26 10q8 4 4 11-4 6-12 4l-22-4v13H-16z" fill="#E3B58F" /><path d="M14 42q8-20 20-20 8 2 4 11l-8 15z" fill="#E3B58F" /></g>}
    </svg>
  );
}
const Scene = { night: Night, park: Park, bin: Bin };

export default function Simulator() {
  const [id, setId] = useState('night');
  const [vals, setVals] = useState({ night: 260, park: -48, bin: -34 });
  const [knobs, setKnobs] = useState({ night: 450, park: 20, bin: 15 });
  const [thing, setThing] = useState('hand');
  const raf = useRef(0);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const b = builds[id];
  const v = vals[id];
  const k = knobs[id];
  const on = b.on(v, k);
  const S = Scene[id];
  const nudge = (d) => { setKnobs({ ...knobs, [id]: Math.max(b.kmin, Math.min(b.kmax, k + d * b.kstep)) }); };
  const move = (n) => { cancelAnimationFrame(raf.current); setVals((o) => ({ ...o, [id]: n })); };
  // Send the chosen object toward the bin.
  const bring = (t) => {
    setThing(t); cancelAnimationFrame(raf.current);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setVals((o) => ({ ...o, bin: -8 })); return; }
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / 1300);
      setVals((o) => ({ ...o, bin: Math.round(-40 + 32 * (1 - (1 - p) ** 2)) }));
      if (p < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };
  const label = { s: 'Sense', t: 'Think', on: 'Act', off: 'Act' };

  return (
    <div className="sim">
      <div className="sim-tabs" role="group" aria-label="Choose a build">
        {Object.entries(builds).map(([key, x]) => (
          <button key={key} type="button" aria-pressed={key === id} onClick={() => setId(key)}>{x.tab}<small>{x.session}</small></button>
        ))}
      </div>
      <div className="sim-world">
        <S v={v} on={on} thing={thing} />
        <div className="sim-slide">
          <p className="dare">{b.dare}</p>
          {id === 'bin' && (
            <div className="things" role="group" aria-label="Choose what to hold in front of the bin">
              {[['hand', 'A hand'], ['banana', 'A banana'], ['cat', 'A cat']].map(([t, l]) => <button key={t} type="button" aria-pressed={thing === t} onClick={() => bring(t)}>{l}</button>)}
            </div>
          )}
          <label htmlFor="world">{b.world}</label>
          <input id="world" type="range" min={b.min} max={b.max} step={b.step} value={v} onChange={(e) => move(+e.target.value)} aria-valuetext={b.read(v)} />
          <p className="ends"><span>{b.lo}</span><span>{b.hi}</span></p>
        </div>
      </div>
      <div className="sim-code">
        <ol>
          {b.lines(k).map(([type, text], i) => {
            const live = type === 's' || type === 't' || (type === 'on' && on) || (type === 'off' && !on);
            return (
              <li key={i} className={`${live ? 'live' : ''} ${type ? `l-${type}` : ''}`}>
                <span className="tag">{live ? label[type] : ''}</span>
                <code>{Array.isArray(text) ? (
                  <>{text[0]}<span className="knob"><button type="button" onClick={() => nudge(-1)} aria-label={`Lower the number, now ${k}`}>−</button><b>{text[1]}</b><button type="button" onClick={() => nudge(1)} aria-label={`Raise the number, now ${k}`}>+</button></span>{text[2]}</>
                ) : text}</code>
              </li>
            );
          })}
        </ol>
        <dl className="serial"><div><dt>Sensor reading</dt><dd>{Math.abs(v)}{id === 'night' ? '' : ' cm'}</dd></div><div><dt>Your number</dt><dd>{k}{id === 'night' ? '' : ' cm'}</dd></div></dl>
        <p className="sim-say" aria-live="polite"><strong>{b.say(on, { v, thing })}</strong> {b.who}</p>
      </div>
    </div>
  );
}
