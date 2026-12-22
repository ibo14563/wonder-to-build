'use client';
import { useEffect, useRef, useState } from 'react';
import { img } from './A';

// Three builds from the course, simplified. Move the world, and watch the code decide.
const builds = {
  night: {
    dare: 'Can you turn the lamp on without making it dark?',
    tab: 'Night light', session: 'Session 4', who: 'It helps anyone walking home after dark.',
    world: 'How dark is it?', lo: 'Daylight', hi: 'Night', min: 200, max: 700, start: 260, step: 5,
    knob: 'DARK_LEVEL', k0: 450, kmin: 150, kmax: 650, kstep: 50,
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

// The lamp from the street scene. The sun sets behind the mountains, so it is clipped to the ridge line.
const RIDGE = 'M0 -60H1160V196L1160 196L1140 199L1120 201L1100 200L1080 196L1060 196L1040 202L1020 208L1000 211L980 217L960 219L940 216L920 210L900 203L880 199L860 199L840 197L820 194L800 191L780 197L760 205L740 211L720 209L700 209L680 212L660 209L640 202L620 195L600 191L580 189L560 185L540 180L520 176L500 177L480 181L460 183L440 179L420 179L400 184L380 189L360 194L340 197L320 200L300 204L280 203L260 197L240 196L220 201L200 207L180 214L160 220L140 218L120 214L100 208L80 204L60 205L40 207L20 206L0 204Z';
function Night({ v, on }) {
  const d = Math.max(0, (v - 270) / 430);
  const pic = (n) => ({ href: img(`street/${n}-2172.webp`), width: 2172, height: 724 });
  return (
    <svg viewBox="0 -46 1160 746" aria-hidden="true">
      <clipPath id="ridge"><path d={RIDGE} /></clipPath>
      <rect x="-6" y="-52" width="1172" height="66" fill="#D8F1FB" /><image {...pic('day')} />
      <g opacity={d}><rect x="-6" y="-52" width="1172" height="66" fill="#14213D" /><image {...pic('night')} /></g>
      <g clipPath="url(#ridge)"><circle cx={610} cy={44 + d * 330} r="46" fill="#FFD23F" /></g>
      <image href={img('street/cone.webp')} x="180" y="280" width="380" height="412" opacity={on ? 1 : 0} className="fade" />
    </svg>
  );
}
// The moving pieces. Each keeps the size it was drawn at, so one scale places it.
const Piece = ({ n, w, h, ...rest }) => <image href={img(`demo/${n}.webp`)} width={w} height={h} {...rest} />;
const Hills = () => <><rect x="-8" y="-8" width="1136" height="736" fill="#D8F1FB" /><svg width="1120" height="378" viewBox="430 -112 1120 378"><image href={img('street/day-2172.webp')} width="2172" height="724" /></svg><rect x="-8" y="374" width="1136" height="246" fill="#FDEDD8" /><rect x="-8" y="374" width="1136" height="14" fill="#F2D9B4" /></>;

function Park({ v, on }) {
  const back = 800 - -v * 4.3;
  return (
    <svg viewBox="0 0 1120 720" aria-hidden="true">
      <Hills /><rect x="-8" y="612" width="1136" height="120" fill="#14213D" /><path d="M20 670h1080" stroke="#FFFDF9" strokeWidth="8" strokeDasharray="60 44" />
      <g transform="translate(812 184) scale(.695)"><Piece n="wall" w={721} h={623} /></g>
      <path d={`M${back + 6} 421H812`} stroke={on ? '#C1121F' : '#14213D'} strokeWidth="6" strokeDasharray="10 10" />
      <g transform={`translate(${back - 522} 326) scale(.435)`}><Piece n="car" w={1203} h={668} /></g>
      <g className={on ? 'waves on' : 'waves'} fill="none" stroke="#C1121F" strokeWidth="12" strokeLinecap="round"><path d="M906 152a48 48 0 0 1 68 0" /><path d="M880 120a86 86 0 0 1 120 0" /></g>
    </svg>
  );
}
function Bin({ v, on, thing }) {
  const tip = 622 - -v * 11;
  const s = 0.36;
  return (
    <svg viewBox="0 0 1120 720" aria-hidden="true">
      <Hills /><rect x="-8" y="612" width="1136" height="120" fill="#F8B33E" />
      <g transform="translate(640 322) scale(.476)">
        <Piece n="bin" w={930} h={701} />
        <g className="lid" style={{ transformOrigin: '886px 43px', transform: `rotate(${on ? 50 : 0}deg)` }}><Piece n="lid" w={930} h={94} /></g>
      </g>
      {thing === 'cat'
        ? <g transform={`translate(${tip - 965 * s} ${656 - 795 * s}) scale(${s})`}><Piece n="cat" w={966} h={795} /></g>
        : <g transform={`translate(${tip - 1284 * s} ${thing === 'banana' ? 316 : 331}) scale(${s})`}><rect x="-2000" y={thing === 'banana' ? 149 : 108} width="2130" height="238" fill="#2459C4" /><Piece n={thing} w={1286} h={thing === 'banana' ? 396 : 355} /></g>}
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
