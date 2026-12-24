// The parts in the student kit, drawn from above at one scale: 20 units is one breadboard
// pitch (2.54 mm). Pin positions on the Uno follow the real board, so wires land where they should.

export const PITCH = 20;

export const WIRE = {
  red: '#D3263A', black: '#262D3D', orange: '#EE7A2E', yellow: '#F0B400', green: '#2C9A4B',
  white: '#DDE3EE', blue: '#2F6FDE', violet: '#7D55B8', teal: '#169A9A', brown: '#8A5A34',
};

const LED = {
  red: ['#FF9A93', '#D92B34', '#7E1019'],
  yellow: ['#FFEFA6', '#E5AE1B', '#8A6206'],
  green: ['#A9F0B8', '#2B9E48', '#0E5423'],
  blue: ['#A9C8FF', '#2B62D9', '#10307C'],
  white: ['#FFFFFF', '#DCE3EE', '#93A0B6'],
};
const LIT = { red: '#FF4B4B', yellow: '#FFD23F', green: '#45E06A', blue: '#5C9BFF', white: '#FFF6D6' };

/* Shared gradients and textures. Each drawing passes its own prefix so ids never clash on a page. */
export function KitDefs({ id }) {
  return (
    <defs>
      <pattern id={`${id}-holes`} width="20" height="20" patternUnits="userSpaceOnUse">
        <rect x="5" y="5" width="10" height="10" rx="2" fill="#C8CEDA" />
        <rect x="6.5" y="6.5" width="7" height="7" rx="1" fill="#434C60" />
      </pattern>
      <linearGradient id={`${id}-face`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#FFFFFF" /><stop offset="1" stopColor="#ECEFF5" /></linearGradient>
      <linearGradient id={`${id}-groove`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#B9C0CE" /><stop offset="1" stopColor="#E3E7EE" /></linearGradient>
      <linearGradient id={`${id}-pcb`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#1D66B8" /><stop offset="1" stopColor="#134A8E" /></linearGradient>
      <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#F4F6FA" /><stop offset=".5" stopColor="#C3CAD6" /><stop offset="1" stopColor="#98A2B5" /></linearGradient>
      <linearGradient id={`${id}-black`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#3A4254" /><stop offset="1" stopColor="#1B212E" /></linearGradient>
      <radialGradient id={`${id}-can`}><stop offset=".52" stopColor="#5E687C" /><stop offset=".56" stopColor="#8B95A8" /><stop offset=".8" stopColor="#E7EBF2" /><stop offset="1" stopColor="#A6AFC0" /></radialGradient>
      <radialGradient id={`${id}-shade`}><stop stopColor="#14213D" /><stop offset=".55" stopColor="#14213D" stopOpacity=".8" /><stop offset="1" stopColor="#14213D" stopOpacity="0" /></radialGradient>
      <pattern id={`${id}-mesh`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H7M0 0V7" stroke="#8F99AC" strokeWidth="1.6" /></pattern>
      {Object.entries(LED).map(([c, [a, b, d]]) => (
        <radialGradient key={c} id={`${id}-led-${c}`} cx=".38" cy=".34" r=".75"><stop stopColor={a} /><stop offset=".5" stopColor={b} /><stop offset="1" stopColor={d} /></radialGradient>
      ))}
      {Object.entries(LIT).map(([c, a]) => (
        <radialGradient key={c} id={`${id}-glow-${c}`}><stop stopColor={a} stopOpacity=".85" /><stop offset=".25" stopColor={a} stopOpacity=".42" /><stop offset="1" stopColor={a} stopOpacity="0" /></radialGradient>
      ))}
      {Object.entries(LIT).map(([c, a]) => (
        <radialGradient key={c} id={`${id}-on-${c}`}><stop stopColor="#FFFFFF" /><stop offset=".45" stopColor={a} /><stop offset="1" stopColor={a} /></radialGradient>
      ))}
    </defs>
  );
}

/* A breadboard. Rows sit at fixed heights; `row` maps their real names to y. */
export const row = { 'top-': 24, 'top+': 44, a: 88, b: 108, c: 128, d: 148, e: 168, f: 208, g: 228, h: 248, i: 268, j: 288, 'low-': 332, 'low+': 352 };
export const colX = (c) => 30 + c * PITCH;

export function Breadboard({ id, cols }) {
  const w = colX(cols - 1) + 30;
  const run = cols * PITCH;
  const block = (y, rows) => <rect transform={`translate(20 ${y - 10})`} width={run} height={rows * PITCH} fill={`url(#${id}-holes)`} />;
  return (
    <g>
      <rect y="9" width={w} height="376" rx="9" fill="#B4BCCB" />
      <rect width={w} height="376" rx="9" fill={`url(#${id}-face)`} />
      <rect y="181" width={w} height="14" fill={`url(#${id}-groove)`} />
      <g strokeWidth="2.5"><path d={`M20 9H${w - 20}M20 317H${w - 20}`} stroke="#2F6FDE" /><path d={`M20 59H${w - 20}M20 367H${w - 20}`} stroke="#D3263A" /></g>
      {block(24, 2)}{block(88, 5)}{block(208, 5)}{block(332, 2)}
      <g fill="#8A94A8" fontSize="9" fontFamily="var(--mono)" textAnchor="middle">
        {['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'].map((r) => <text key={r} x="12" y={row[r] + 3}>{r}</text>)}
        {Array.from({ length: Math.ceil(cols / 5) }, (_, i) => <text key={i} x={colX(i * 5)} y="76">{i * 5 + 1}</text>)}
      </g>
    </g>
  );
}

/* The Uno. x of a pin is its real offset from the left edge. */
const DIGITAL = { GND: 208, 13: 228, 12: 248, 11: 268, 10: 288, 9: 308, 8: 328, 7: 360, 6: 380, 5: 400, 4: 420, 3: 440, 2: 460, 1: 480, 0: 500 };
const POWER = { RST: 260, '3V3': 280, '5V': 300, G1: 320, G2: 340, VIN: 360, A0: 400, A1: 420, A2: 440, A3: 460, A4: 480, A5: 500 };
export const pin = (name) => (name in DIGITAL ? [DIGITAL[name], 20] : [POWER[name], 400]);

function Header({ x, y, n }) {
  return (
    <g>
      <rect x={x - 10} y={y - 11} width={n * 20} height="22" rx="2" fill="#1B212E" />
      {Array.from({ length: n }, (_, i) => <rect key={i} x={x - 4 + i * 20} y={y - 4} width="8" height="8" rx="1" fill="#59637A" />)}
    </g>
  );
}

export function Uno({ id, className }) {
  return (
    <g className={className}>
      <path d="M8 8H508l12 12v98l20 20v256l-20 20v10H8z" transform="translate(0 9)" fill="#0D3568" />
      <path d="M10 0H508l12 12v98l20 20v260l-20 20v10H10a10 10 0 0 1-10-10V10A10 10 0 0 1 10 0z" fill={`url(#${id}-pcb)`} />
      <g fill="#FFFFFF" stroke="#C9D8EE" strokeWidth="4"><circle cx="110" cy="22" r="10" /><circle cx="118" cy="398" r="10" /><circle cx="520" cy="190" r="9" /><circle cx="520" cy="334" r="9" /></g>
      <g stroke="#3C82CF" strokeWidth="2" fill="none" opacity=".55"><path d="M248 32V70L300 122V262M288 32V60L352 124V262M360 32V90L390 120V262M400 32V130M440 32V100L470 130V262M300 388V352L270 322M400 388V340M440 388V350L460 330" /></g>
      {/* USB, power jack, reset */}
      <rect x="-46" y="78" width="124" height="92" rx="4" fill={`url(#${id}-metal)`} /><rect x="-46" y="78" width="16" height="92" rx="3" fill="#8C97AB" /><path d="M-20 100h84M-20 148h84" stroke="#9AA4B6" strokeWidth="3" />
      <rect x="-14" y="318" width="112" height="78" rx="5" fill={`url(#${id}-black)`} /><rect x="-14" y="318" width="26" height="78" rx="5" fill="#11161F" />
      <rect x="24" y="14" width="34" height="34" rx="4" fill={`url(#${id}-metal)`} /><circle cx="41" cy="31" r="9" fill="#B8323B" />
      {/* Chips and small parts */}
      <g fill={`url(#${id}-metal)`}>{Array.from({ length: 14 }, (_, i) => <g key={i}><rect x={236 + i * 19.6} y="254" width="8" height="9" /><rect x={236 + i * 19.6} y="325" width="8" height="9" /></g>)}</g>
      <rect x="226" y="262" width="282" height="64" rx="4" fill={`url(#${id}-black)`} /><path d="M226 284a10 10 0 0 1 0 20" fill="#0E131C" /><text x="372" y="300" textAnchor="middle" fill="#8691A8" fontSize="15" fontFamily="var(--mono)">ATMEGA328P</text>
      <rect x="126" y="140" width="46" height="46" rx="3" fill={`url(#${id}-black)`} /><rect x="102" y="104" width="52" height="20" rx="9" fill={`url(#${id}-metal)`} />
      <g><circle cx="140" cy="300" r="19" fill={`url(#${id}-metal)`} /><path d="M126 288a19 19 0 0 1 28 0z" fill="#262D3D" /><circle cx="186" cy="300" r="19" fill={`url(#${id}-metal)`} /><path d="M172 288a19 19 0 0 1 28 0z" fill="#262D3D" /></g>
      <rect x="474" y="140" width="40" height="60" rx="3" fill="#1B212E" /><g fill={`url(#${id}-metal)`}>{[0, 1, 2].map((i) => <g key={i}><circle cx="484" cy={151 + i * 19} r="5" /><circle cx="504" cy={151 + i * 19} r="5" /></g>)}</g>
      <Header x={148} y={20} n={10} /><Header x={360} y={20} n={8} /><Header x={220} y={400} n={8} /><Header x={400} y={400} n={6} />
      <g fill="#EAF2FD" fontSize="12" fontFamily="var(--mono)" fontWeight="600" textAnchor="middle">
        {['13', '12', '11', '10', '9', '8', '7', '6', '5', '4', '3', '2'].map((n) => <text key={n} x={DIGITAL[n]} y="47">{n}</text>)}
        <text x="206" y="47" fontSize="9.5">GND</text><text x="298" y="380" fontSize="11">5V</text><text x="331" y="380" fontSize="9.5">GND</text>
        {['A0', 'A1', 'A2', 'A3', 'A4', 'A5'].map((n) => <text key={n} x={POWER[n]} y="380" fontSize="10">{n}</text>)}
      </g>
      <text x="318" y="190" fill="#FFFFFF" fontSize="54" fontWeight="700" fontFamily="var(--head)" letterSpacing="-1">UNO</text>
      <rect x="236" y="74" width="12" height="7" rx="1.5" className="uno-l" fill="#F0B400" /><text x="258" y="82" fill="#EAF2FD" fontSize="11" fontFamily="var(--mono)">L</text>
      <circle cx="496" cy="110" r="14" fill="#8DF7A2" opacity=".28" /><rect x="490" y="106" width="12" height="7" rx="1.5" fill="#8DF7A2" /><text x="478" y="126" fill="#EAF2FD" fontSize="11" fontFamily="var(--mono)">ON</text>
    </g>
  );
}

/* Small parts. Each is drawn around its own centre. */
export function Led({ id, color, className = '' }) {
  return (
    <g className={`led ${className}`}>
      <circle className="led-glow" r="118" fill={`url(#${id}-glow-${color})`} />
      <circle cx="3" cy="6" r="22" fill="#14213D" opacity=".18" />
      <circle r="22" fill={LED[color][2]} /><circle r="18.5" fill={`url(#${id}-led-${color})`} />
      <circle className="led-on" r="20" fill={`url(#${id}-on-${color})`} />
      <path d="M-11-6a13 13 0 0 1 9-8" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity=".7" />
    </g>
  );
}

export function Resistor({ id }) {
  return (
    <g>
      <path d="M0-40V40" stroke={`url(#${id}-metal)`} strokeWidth="3.5" /><path d="M0-40V40" stroke="#8D97AA" strokeWidth="1" />
      <rect x="-5" y="-19" width="16" height="42" rx="7" fill="#14213D" opacity=".16" />
      <rect x="-8" y="-22" width="16" height="44" rx="7" fill="#D8B988" /><rect x="-8" y="-22" width="6" height="44" rx="3" fill="#FFFFFF" opacity=".28" />
      <g><rect x="-8" y="-14" width="16" height="5" fill="#7A4423" /><rect x="-8" y="-5" width="16" height="5" fill="#1B212E" /><rect x="-8" y="4" width="16" height="5" fill="#C1121F" /><rect x="-8" y="14" width="16" height="4" fill="#C79A2B" /></g>
    </g>
  );
}

export function Button({ id, className = '' }) {
  return (
    <g className={className}>
      <rect x="-20" y="-18" width="48" height="48" rx="4" fill="#14213D" opacity=".18" />
      <g fill={`url(#${id}-metal)`}><rect x="-24" y="-24" width="8" height="48" /><rect x="16" y="-24" width="8" height="48" /></g>
      <rect x="-24" y="-20" width="48" height="40" rx="3" fill={`url(#${id}-black)`} /><rect x="-20" y="-17" width="40" height="34" rx="2" fill={`url(#${id}-metal)`} />
      <circle r="13" fill="#1B212E" /><circle className="btn-cap" r="11" fill="#39435A" />
    </g>
  );
}

export function LightSensor({ className = '' }) {
  return (
    <g className={className}>
      <circle cx="3" cy="5" r="19" fill="#14213D" opacity=".18" /><circle r="19" fill="#C9875F" /><circle r="16" fill="#F0C3A2" />
      <path d="M-10-7H8a3.5 3.5 0 0 1 0 7H-7a3.5 3.5 0 0 0 0 7H10" fill="none" stroke="#9A3D24" strokeWidth="2.8" strokeLinecap="round" />
    </g>
  );
}

export function Buzzer({ id, className = '' }) {
  return (
    <g className={className}>
      <circle cx="4" cy="8" r="46" fill="#14213D" opacity=".2" /><circle r="46" fill={`url(#${id}-black)`} /><circle r="38" fill="none" stroke="#4A5468" strokeWidth="2" />
      <circle r="8" fill="#0A0E16" /><path d="M-29-20h12M-23-26v12" stroke="#C3CAD6" strokeWidth="3" strokeLinecap="round" />
      <g className="beep" fill="none" stroke="#C1121F" strokeWidth="5" strokeLinecap="round"><path d="M34-46a58 58 0 0 1 14 18" /><path d="M46-62a78 78 0 0 1 20 26" /></g>
    </g>
  );
}

export function Knob({ id }) {
  return (
    <g>
      <circle cx="4" cy="8" r="38" fill="#14213D" opacity=".2" /><circle r="38" fill={`url(#${id}-metal)`} /><circle r="27" fill={`url(#${id}-black)`} />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d="M0-27V-22" transform={`rotate(${i * 22.5})`} stroke="#59637A" strokeWidth="2.5" />)}
      <path d="M0-20V-6" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" transform="rotate(38)" />
    </g>
  );
}

export function Servo({ id, className = '' }) {
  return (
    <g className={className}>
      <rect x="-41" y="-112" width="94" height="250" rx="8" fill="#14213D" opacity=".16" />
      <rect x="-46" y="-122" width="92" height="250" rx="8" fill="#1F57BE" /><circle cy="-104" r="7" fill="#0E2C66" /><circle cy="110" r="7" fill="#0E2C66" />
      <rect x="-46" y="-86" width="92" height="178" rx="5" fill="#2F6FDE" /><rect x="-46" y="-86" width="92" height="178" rx="5" fill="#FFFFFF" opacity=".08" />
      <rect x="-34" y="68" width="68" height="20" rx="2" fill="#F4F6FA" /><text y="84" textAnchor="middle" fill="#14213D" fontSize="16" fontWeight="700" fontFamily="var(--head)">SG90</text>
      <circle cy="-40" r="38" fill="#2862CB" /><circle cy="-10" r="17" fill="#2862CB" />
      <g className="horn"><path d="M-14-40a14 14 0 0 1 28 0l-6 92a8 8 0 0 1-16 0z" transform="translate(5 9)" fill="#14213D" opacity=".2" /><path d="M-15-40a15 15 0 0 1 30 0l-7 92a8 8 0 0 1-16 0z" fill="#FFFFFF" /><path d="M-15-40a15 15 0 0 1 30 0l-7 92a8 8 0 0 1-16 0z" fill="none" stroke="#C3CAD6" strokeWidth="2" /><circle cy="-40" r="6" fill="#98A2B5" />{[0, 20, 40].map((y) => <circle key={y} cy={y} r="2.8" fill="#98A2B5" />)}</g>
    </g>
  );
}

export function DistanceSensor({ id, className = '' }) {
  return (
    <g className={className}>
      <rect x="-74" y="-168" width="157" height="354" rx="6" fill="#14213D" opacity=".18" />
      <rect x="-78.5" y="-177" width="157" height="354" rx="6" fill={`url(#${id}-pcb)`} />
      {[-98, 98].map((y) => <g key={y} transform={`translate(8 ${y})`}><circle r="64" fill={`url(#${id}-can)`} /><circle r="46" fill="#3D475B" /><circle r="46" fill={`url(#${id}-mesh)`} /><circle r="46" fill="none" stroke="#6D778B" strokeWidth="3" /></g>)}
      <rect x="-28" y="-13" width="62" height="26" rx="12" fill={`url(#${id}-metal)`} />
      <rect x="-86" y="-40" width="20" height="80" rx="2" fill="#1B212E" /><g fill={`url(#${id}-metal)`}>{[-30, -10, 10, 30].map((y) => <rect key={y} x="-96" y={y - 3} width="14" height="6" />)}</g>
      <g fill="#EAF2FD" fontSize="13" fontWeight="700" fontFamily="var(--mono)"><text x="58" y="-162">T</text><text x="58" y="172">R</text></g>
      <g className="ping" fill="none" stroke="#2F6FDE" strokeWidth="5" strokeLinecap="round"><path d="M88-130a70 70 0 0 1 0 64" /><path d="M104-146a96 96 0 0 1 0 96" /></g>
    </g>
  );
}

/* A jumper wire: shadow, body, and a thin highlight, all following the same path. */
export function Wire({ d, color, from, to, className = '' }) {
  const plug = ([x, y, way]) => <rect key={`${x}-${y}`} x={x - 6} y={way === 'up' ? y - 32 : y + 2} width="12" height="30" rx="2.5" fill="#1B212E" />;
  return (
    <g className={`wire ${className}`} fill="none" strokeLinecap="round">
      <path d={d} pathLength="1" stroke="#14213D" strokeOpacity=".2" strokeWidth="9" transform="translate(5 8)" />
      <path d={d} pathLength="1" stroke={WIRE[color]} strokeWidth="9" />
      <path d={d} pathLength="1" stroke="#FFFFFF" strokeOpacity=".38" strokeWidth="2.5" transform="translate(-1.5 -2)" />
      {(from || to) && <g className="wire-ends">{[from, to].filter(Boolean).map(plug)}</g>}
    </g>
  );
}
