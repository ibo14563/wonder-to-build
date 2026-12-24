import { Breadboard, Button, Buzzer, DistanceSensor, KitDefs, Knob, Led, LightSensor, Resistor, Servo, Uno, WIRE } from './Kit';

// Everything in one student kit, laid out like a workbench photo. Same drawings, same scale family.
const wire = (d, c) => <g key={d} fill="none" strokeLinecap="round"><path d={d} stroke="#14213D" strokeOpacity=".18" strokeWidth="9" transform="translate(4 7)" /><path d={d} stroke={WIRE[c]} strokeWidth="9" /><path d={d} stroke="#FFFFFF" strokeOpacity=".38" strokeWidth="2.5" transform="translate(-1.5 -2)" /></g>;
const parts = [
  ['Arduino Uno board', 1, 'wide', '-60 -16 620 460', (id) => <Uno id={id} />],
  ['Breadboard, 830 holes', 1, 'wide', '-8 -8 1336 400', (id) => <Breadboard id={id} cols={63} />],
  ['Jumper wires', 40, '', '0 0 260 200', () => [['M20 40C90 0 150 110 240 60', 'red'], ['M20 80C100 30 150 150 240 95', 'yellow'], ['M20 120C90 80 160 180 240 130', 'blue'], ['M20 160C100 120 150 210 240 165', 'green']].map(([d, c]) => wire(d, c))],
  ['LEDs in five colors', 10, '', '0 0 260 200', (id) => ['red', 'yellow', 'green', 'blue', 'white'].map((c, i) => <g key={c} transform={`translate(${46 + (i % 3) * 84 + (i > 2 ? 42 : 0)} ${i > 2 ? 142 : 62}) scale(1.35)`}><Led id={id} color={c} /></g>)],
  ['Resistors', 10, '', '0 0 260 200', (id) => [0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${55 + i * 50} 100) scale(1.7)`}><Resistor id={id} /></g>)],
  ['Push buttons', 2, '', '0 0 260 200', (id) => [80, 180].map((x) => <g key={x} transform={`translate(${x} 100) scale(1.6)`}><Button id={id} /></g>)],
  ['Light sensor', 1, '', '0 0 260 200', () => <g transform="translate(130 100) scale(2.6)"><LightSensor /></g>],
  ['Knobs', 2, '', '0 0 260 200', (id) => [[88, 1.35], [188, 0.8]].map(([x, k]) => <g key={x} transform={`translate(${x} 100) scale(${k})`}><Knob id={id} /></g>)],
  ['Buzzer', 1, '', '0 0 260 200', (id) => <g transform="translate(130 100) scale(1.4)"><Buzzer id={id} /></g>],
  ['Servo motor', 1, '', '-130 -130 260 270', (id) => <g transform="rotate(90)"><Servo id={id} /></g>],
  ['Distance sensor', 1, '', '-200 -130 400 270', (id) => <g transform="rotate(90)"><DistanceSensor id={id} /></g>],
];

export default function KitSpread() {
  return (
    <ul className="spread">
      {parts.map(([name, n, size, box, draw], i) => (
        <li key={name} className={size}>
          <svg viewBox={box} aria-hidden="true"><KitDefs id={`k${i}`} />{draw(`k${i}`)}</svg>
          <p>{name}{n > 1 && <> <span>× {n}</span></>}</p>
        </li>
      ))}
    </ul>
  );
}
