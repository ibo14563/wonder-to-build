import { Breadboard, Button, Buzzer, DistanceSensor, KitDefs, Led, LightSensor, Resistor, Servo, Uno, Wire, colX, pin, row } from './Kit';

// The course board, wired on the course's own pin map. Nothing is taken off between units:
// `stage` 1 to 5 decides how much of it has been built so far.
const BB = [60, 34];
const UNO = [130, 520];
const hole = (c, r) => [BB[0] + colX(c), BB[1] + row[r]];
const at = (n) => { const [x, y] = pin(n); return [UNO[0] + x, UNO[1] + y]; };
const move = ([x, y]) => `translate(${x} ${y})`;

// From an Uno pin up to a hole: leaves the header straight, arrives straight.
const run = (n, c, r = 'j') => {
  const [px, py] = at(n);
  const [hx, hy] = hole(c, r);
  return { d: `M${px} ${py - 30}C${px} ${py - 108} ${hx} ${hy + 128} ${hx} ${hy + 32}`, from: [px, py, 'up'], to: [hx, hy, 'down'] };
};
// A short solid jumper between two holes.
const jump = (a, b, bend = 0) => { const [x1, y1] = hole(...a); const [x2, y2] = hole(...b); return `M${x1} ${y1}Q${(x1 + x2) / 2 + bend} ${(y1 + y2) / 2} ${x2} ${y2}`; };

const lights = [['red', 12, 4, 'orange'], ['yellow', 11, 9, 'yellow'], ['green', 10, 14, 'green']];

function LedBranch({ id, color, n, c, wire, className }) {
  return (
    <>
      <Wire {...run(n, c)} color={wire} />
      <g className="part" transform={move([hole(c, 'd')[0], (hole(c, 'd')[1] + hole(c, 'g')[1]) / 2])}><g className="drop"><Resistor id={id} /></g></g>
      <Wire d={jump([c + 1, 'a'], [c + 1, 'top-'], 10)} color="black" />
      <g className="part" transform={move([hole(c, 'b')[0] + 10, hole(c, 'b')[1] + 6])}><g className="drop"><Led id={id} color={color} className={className} /></g></g>
    </>
  );
}

export default function Board({ id = 'board', stage = 5, live = false, label }) {
  const g = (n, extra = '') => `layer ${stage >= n ? 'is-in' : ''} ${extra}`;
  const v5 = at('5V');
  const gnd = at('GND');
  const a0 = at('A0');
  const p9 = at(9);
  const plus = hole(1, 'low+');
  const minus = hole(2, 'low-');
  return (
    <svg className={`board ${live ? 'is-live' : ''}`} data-stage={stage} viewBox="0 0 1150 1000" preserveAspectRatio="xMinYMid" role="img" aria-label={label}>
      <KitDefs id={id} />

      <g className="layer is-in keep">
        <path d="M-2400 646H86" stroke="#262D3D" strokeWidth="26" /><path d="M-2400 641H86" stroke="#59637A" strokeWidth="4" />
        <g transform={move(BB)}><Breadboard id={id} cols={38} /></g>
        <g transform={move(UNO)}><Uno id={id} /></g>
        <Wire d={`M${v5[0]} ${v5[1] + 30}C${v5[0]} ${v5[1] + 92} 30 ${v5[1] + 96} 30 ${v5[1] - 130}S${plus[0]} ${plus[1] + 170} ${plus[0]} ${plus[1] + 32}`} color="red" from={[v5[0], v5[1], 'down']} to={[...plus, 'down']} />
        <Wire d={`M${gnd[0]} ${gnd[1] - 30}C${gnd[0]} ${gnd[1] - 100} ${minus[0]} ${minus[1] + 120} ${minus[0]} ${minus[1] + 32}`} color="black" from={[...gnd, 'up']} to={[...minus, 'down']} />
        <Wire d={`M${hole(0, 'low-').join(' ')}C18 ${hole(0, 'low-')[1] - 30} 18 ${hole(0, 'top-')[1] + 40} ${hole(0, 'top-').join(' ')}`} color="black" />
      </g>

      {/* Weeks 1 and 2: a traffic light */}
      <g className={g(1)}>
        {lights.map(([c, n, col, w]) => <LedBranch key={c} id={id} color={c} n={n} c={col} wire={w} className={`tl-${c}`} />)}
      </g>

      {/* Weeks 3 and 4: a button, a light sensor and the lamp it controls */}
      <g className={g(2)}>
        <LedBranch id={id} color="white" n={5} c={22} wire="white" className="lamp" />
        <Wire {...run(2, 27)} color="blue" />
        <Wire d={jump([29, 'a'], [29, 'top-'], 10)} color="black" />
        <g className="part" transform={move([hole(28, 'e')[0], (hole(28, 'e')[1] + hole(28, 'f')[1]) / 2])}><g className="drop"><Button id={id} /></g></g>
        <Wire d={`M${a0[0]} ${a0[1] + 30}C${a0[0]} ${a0[1] + 96} 726 ${a0[1] + 60} 726 ${a0[1] - 110}S${hole(33, 'j')[0]} ${hole(33, 'j')[1] + 170} ${hole(33, 'j')[0]} ${hole(33, 'j')[1] + 32}`} color="violet" from={[...a0, 'down']} to={[...hole(33, 'j'), 'down']} />
        <Wire d={jump([34, 'j'], [34, 'low-'], 8)} color="black" />
        <g className="part" transform={move([hole(33, 'h')[0] + 10, hole(33, 'h')[1]])}><g className="drop"><LightSensor /><circle className="shade" r="92" fill={`url(#${id}-shade)`} /></g></g>
      </g>

      {/* Weeks 5 and 6: sound, movement and distance */}
      <g className={g(3)}>
        <Wire {...run(8, 17, 'e')} color="brown" />
        <Wire d={jump([20, 'e'], [20, 'low-'], 6)} color="black" />
        <g className="part" transform={move([(hole(17, 'c')[0] + hole(20, 'c')[0]) / 2, hole(17, 'c')[1]])}><g className="drop"><Buzzer id={id} /></g></g>

        <Wire className="keep" d={`M${p9[0]} ${p9[1] - 30}C${p9[0]} ${p9[1] - 86} 560 462 700 470S952 520 952 660`} color="orange" from={[...p9, 'up']} />
        <Wire className="keep" d={`M964 660C964 540 ${hole(36, 'low+')[0]} 530 ${hole(36, 'low+')[0]} ${hole(36, 'low+')[1] + 32}`} color="red" to={[...hole(36, 'low+'), 'down']} />
        <Wire className="keep" d={`M976 660C980 520 ${hole(35, 'low-')[0]} 520 ${hole(35, 'low-')[0]} ${hole(35, 'low-')[1] + 32}`} color="brown" to={[...hole(35, 'low-'), 'down']} />
        <g className="part keep" transform="translate(964 780)"><g className="drop"><Servo id={id} /></g></g>

        <Wire className="keep" d={`M${at(7)[0]} ${at(7)[1] - 30}C${at(7)[0]} 440 860 486 884 380S868 230 912 230`} color="teal" from={[...at(7), 'up']} />
        <Wire className="keep" d={`M${at(6)[0]} ${at(6)[1] - 30}C${at(6)[0]} 456 880 500 900 392S884 250 912 250`} color="green" from={[...at(6), 'up']} />
        <Wire className="keep" d={`M912 210C872 210 858 330 ${hole(37, 'low+')[0]} ${hole(37, 'low+')[1]}`} color="red" />
        <Wire className="keep" d={`M912 270C890 270 880 350 ${hole(37, 'low-')[0]} ${hole(37, 'low-')[1]}`} color="black" />
        <g className="part keep" transform="translate(1000 240)"><g className="drop"><DistanceSensor id={id} /></g></g>
      </g>

      {/* Weeks 7 and 8: choose the blocks one person needs */}
      <g className={`tags ${stage === 4 ? 'is-in' : ''}`} aria-hidden="true">
        {[[1000, 452, 'Sense'], [400, 742, 'Think'], [964, 946, 'Act']].map(([x, y, t]) => (
          <g key={t} transform={`translate(${x} ${y})`}><rect x="-78" y="-30" width="156" height="60" rx="8" fill="#14213D" /><text y="12" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="600" fontFamily="var(--head)">{t}</text></g>
        ))}
      </g>

      {/* Weeks 9 and 10: the project card that stands beside the finished device */}
      <g className={`card ${stage === 5 ? 'is-in' : ''}`} aria-hidden="true">
        <g transform="translate(24 600) rotate(-3)">
          <rect x="6" y="12" width="430" height="358" rx="6" fill="#14213D" opacity=".2" /><rect width="430" height="358" rx="6" fill="#FFFFFF" />
          <text x="30" y="56" fontSize="33" fontWeight="600" fontFamily="var(--head)" fill="#14213D">A bin that opens itself</text>
          <path d="M30 76H400" stroke="#C1121F" strokeWidth="4" />
          <g fontFamily="var(--body)" fontSize="21">
            {[['Who it helps', 'My grandmother. Her hands are full.'], ['How it works', 'It opens when a hand is 15 cm away.'], ['What we tested', 'Three hands, a book and the cat.'], ['Who helped us', 'Our partner pair. AI fixed one line.']].map(([a, b], i) => (
              <g key={a} transform={`translate(30 ${112 + i * 62})`}><text fill="#5B6679" fontSize="17">{a}</text><text y="26" fill="#14213D" fontWeight="600">{b}</text></g>
            ))}
          </g>
        </g>
      </g>
    </svg>
  );
}
