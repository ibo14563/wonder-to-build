'use client';
import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { cohort } from '../lib/site';

// Five questions, one for each unit. A right answer earns the stamp students collect in the real course.
// Each wrong answer has its own nudge, so a miss teaches something.
const qs = [
  { stamp: 'Light Maker', q: 'You plug in the last wire and the LED lights up. Why?', look: ['/#light', 'Try the circuit again'],
    a: [['The loop was complete, so electricity could flow.', 1], ['The wire added extra power to the LED.', 'A wire doesn’t make power. It gives electricity a path.'], ['The board switched on when the wire went in.', 'The board had power the whole time. Something else was missing.']],
    yes: 'No complete path, no power. That’s the first idea in the course.' },
  { stamp: 'Sensor Scout', q: 'A street lamp comes on by itself. What does it sense?', look: ['/#street', 'Watch the street again'],
    a: [['What time it is.', 'It has no clock. On a dark stormy afternoon it would come on early.'], ['How much light there is.', 1], ['Whether someone is walking past.', 'It lights up for an empty street too.']],
    yes: 'It measures light. The code decides how dark is dark enough.' },
  { stamp: 'Motion Maker', q: 'A banana can open the smart bin. Why?', look: ['/course#try', 'Hold up the banana again'],
    a: [['The sensor thinks the banana is a hand.', 'It doesn’t think anything. It only sends the code a number.'], ['Yellow things reflect more light.', 'This sensor uses sound, so color doesn’t matter.'], ['The sensor only measures how close something is.', 1]],
    yes: 'It knows a distance and nothing else. Good builders know what their sensors can’t see.' },
  { stamp: 'Problem Finder', q: 'You want to build something for your grandmother. What comes first?',
    a: [['Choose the best sensor.', 'Best for what? You don’t know the problem yet.'], ['Ask what’s difficult in her day.', 1], ['Find a popular project and copy it.', 'It might solve somebody’s problem, but maybe not hers.']],
    yes: 'Start with a person. The parts come later.' },
  { stamp: 'Builder', q: 'Your project works. How do you know it’s really yours?',
    a: [['You can explain how it works and what you changed.', 1], ['Nobody else in the class has one.', 'Being the only one doesn’t mean you understand it.'], ['It worked the first time.', 'Lucky! But could you fix it if it stopped?']],
    yes: 'If you can explain it, you built it.' },
];

// Stamps are remembered on this device only. If storage is blocked, they last until the tab closes.
const KEY = 'wtb-stamps';
const listeners = new Set();
let memory = '[]';
const stamps = {
  read() {
    try { return localStorage.getItem(KEY) || memory; } catch { return memory; }
  },
  save(list) {
    memory = JSON.stringify(list);
    try { localStorage.setItem(KEY, memory); } catch { /* memory still has it */ }
    listeners.forEach((tell) => tell());
  },
  subscribe(tell) {
    listeners.add(tell);
    addEventListener('storage', tell);
    return () => { listeners.delete(tell); removeEventListener('storage', tell); };
  },
};
const parse = (text) => {
  try { return JSON.parse(text).filter((name) => qs.some((q) => q.stamp === name)); } catch { return []; }
};

const art = {
  'Light Maker': <><path d="M36 58V44a14 14 0 0 1 28 0v14z" /><path d="M32 58h36v6H32z" /><path d="M43 64v12M57 64v12M50 16v8M26 26l6 6M74 26l-6 6" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" /></>,
  'Sensor Scout': <><path d="M14 50q36-40 72 0-36 40-72 0z" fill="none" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" /><circle cx="50" cy="50" r="12" /></>,
  'Motion Maker': <><path d="M30 46h40l-5 34H35z" /><path d="M28 38 62 18l4 7-34 20z" /><path d="M76 26a20 20 0 0 1 6 14M82 40l6-6M82 40l-7-4" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></>,
  'Problem Finder': <><path d="M18 24h64v42H48L34 80V66H18z" /><path d="M43 39q1-7 8-7 8 0 8 7 0 5-8 8v2M51 57v.5" fill="none" stroke="var(--c)" strokeWidth="5" strokeLinecap="round" /></>,
  Builder: <><path d="M20 34v14a15 15 0 0 0 30 0 15 15 0 0 0 30 0V34" fill="none" stroke="currentColor" strokeWidth="11" strokeLinecap="round" /><path d="M39 40v-6a11 11 0 0 1 22 0v6z" /></>,
};

export default function Passport() {
  const got = parse(useSyncExternalStore(stamps.subscribe, stamps.read, () => '[]'));
  const [at, setAt] = useState(null); // null: start at the first stamp still missing
  const [pick, setPick] = useState(null);
  const [shared, setShared] = useState('');

  const missing = qs.findIndex((x) => !got.includes(x.stamp));
  const i = at ?? (missing < 0 ? qs.length : missing);
  const q = qs[i];
  const right = q && pick !== null && q.a[pick][1] === 1;

  const choose = (n) => {
    if (right) return;
    setAt(i);
    setPick(n);
    if (q.a[n][1] === 1 && !got.includes(q.stamp)) stamps.save([...got, q.stamp]);
  };
  const next = () => { setPick(null); setAt(i + 1); };
  const restart = () => { stamps.save([]); setAt(0); setPick(null); setShared(''); };
  const share = async () => {
    const d = { title: 'Wonder to Build', text: 'I filled my Maker Passport. Can you get all five stamps?', url: `${location.origin}/#passport` };
    try {
      if (navigator.share) await navigator.share(d);
      else { await navigator.clipboard.writeText(`${d.text} ${d.url}`); setShared('Link copied. Paste it to a friend.'); }
    } catch { setShared(''); }
  };

  return (
    <div className="pass">
      <div className="pass-q">
        {q ? (
          <>
            <p className="pass-n">Question {i + 1} of {qs.length}</p>
            <h3>{q.q}</h3>
            <div className="pass-a">
              {q.a.map(([t, ok], n) => (
                <button key={t} type="button" className={pick === n ? (ok === 1 ? 'is-yes' : 'is-no') : ''} aria-pressed={pick === n} disabled={right && pick !== n} onClick={() => choose(n)}>{t}</button>
              ))}
            </div>
            <div className="pass-say" role="status">
              {pick !== null && (right ? <p><strong>{q.stamp} stamp earned.</strong> {q.yes}</p> : <p><strong>Not quite.</strong> {q.a[pick][1]}</p>)}
            </div>
            <div className="pass-go">
              {right && <button type="button" className="btn" onClick={next}>{i + 1 < qs.length ? 'Next question' : 'See my passport'}</button>}
              {!right && q.look && <Link href={q.look[0]} className="link">{q.look[1]}</Link>}
            </div>
          </>
        ) : (
          <>
            <p className="pass-n">Passport full</p>
            <h3>You already think like a builder.</h3>
            <p className="pass-end">You have the ideas. In {cohort.start} you’ll earn these stamps with real parts in your hands.</p>
            <div className="pass-go">
              <Link href="/join" className="btn">Join the course</Link>
              <button type="button" className="btn btn-line" onClick={share}>Challenge a friend</button>
            </div>
            <p className="pass-say" role="status">{shared}</p>
            <button type="button" className="link pass-again" onClick={restart}>Start again</button>
          </>
        )}
      </div>
      <div className="pass-card">
        <p className="pass-title">Maker Passport</p>
        <ul>
          {qs.map((x) => {
            const has = got.includes(x.stamp);
            return (
              <li key={x.stamp} className={has ? 'has' : ''}>
                <svg viewBox="0 0 100 100" aria-hidden="true"><circle className="ring" cx="50" cy="50" r="47" /><g fill="currentColor" transform="translate(14 14) scale(.72)">{art[x.stamp]}</g></svg>
                <span>{x.stamp}<span className="only-sr">{has ? ', earned' : ', not earned yet'}</span></span>
              </li>
            );
          })}
        </ul>
        <p className="pass-foot">{got.length} of {qs.length} stamps</p>
      </div>
    </div>
  );
}
