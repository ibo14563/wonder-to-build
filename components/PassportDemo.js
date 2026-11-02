'use client';
import { useEffect, useRef, useState } from 'react';
import { Lightning, Wrench, Lightbulb, Medal, Lock, Check, ArrowCounterClockwise, Sparkle } from '@phosphor-icons/react';
import { themes } from '../lib/programs';

const levels = [
  { id: 'spark', name: 'Spark', Icon: Lightning, theme: 'amber', steps: [['s1', 'Attended a Spark Workshop'], ['s2', 'Simulated a first circuit in Tinkercad'], ['s3', 'Passed the Arduino quiz']] },
  { id: 'builder', name: 'Builder', Icon: Wrench, theme: 'teal', steps: [['b1', 'Created a GitHub repository'], ['b2', 'Built an original sensor project'], ['b3', 'Logged every change, with dates'], ['b4', 'Explained the build to a mentor']] },
  { id: 'innovator', name: 'Innovator', Icon: Lightbulb, theme: 'violet', steps: [['i1', 'Framed a project around a global goal'], ['i2', 'Entered the Innovation Challenge']] },
  { id: 'fellow', name: 'Fellow', Icon: Medal, theme: 'coral', steps: [['f1', 'Trained a TinyML model'], ['f2', 'Presented at Demo Day']] },
];
const total = levels.reduce((n, l) => n + l.steps.length, 0);
const START = ['s1', 's2'];

export default function PassportDemo() {
  const [done, setDone] = useState(() => new Set(START));
  const [sel, setSel] = useState(0);
  const [toast, setToast] = useState('');
  const [fresh, setFresh] = useState(null);
  const timer = useRef();

  const levelDone = (l) => l.steps.every(([id]) => done.has(id));
  const unlocked = (i) => i === 0 || levels.slice(0, i).every(levelDone);
  const pct = Math.round((done.size / total) * 100);
  const earned = levels.filter((l, i) => unlocked(i) && levelDone(l)).length;

  useEffect(() => () => clearTimeout(timer.current), []);

  const toggle = (level, i, id) => {
    if (!unlocked(i)) return;
    const next = new Set(done);
    next.has(id) ? next.delete(id) : next.add(id);
    setDone(next);
    const nowDone = level.steps.every(([s]) => next.has(s));
    if (nowDone && !levelDone(level)) {
      setToast(`${level.name} stamp earned!${i < levels.length - 1 ? ` ${levels[i + 1].name} is unlocked.` : ' Passport complete.'}`);
      setFresh(level.id);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => { setToast(''); if (i < levels.length - 1) setSel(i + 1); }, 1600);
    }
  };

  const reset = () => { setDone(new Set(START)); setSel(0); setToast(''); setFresh(null); };
  const L = levels[sel];
  const t = themes[L.theme];

  return (
    <div className="clay relative overflow-hidden p-5 sm:p-7 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-brand font-extrabold" aria-hidden="true">You</span>
          <div>
            <p className="text-lg font-extrabold leading-tight">Maker Passport</p>
            <p className="text-sm text-muted">{earned} of 4 stamps earned</p>
          </div>
        </div>
        <button type="button" onClick={reset} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-muted hover:bg-canvas hover:text-ink">
          <ArrowCounterClockwise size={16} weight="bold" aria-hidden="true" /> Reset demo
        </button>
      </div>

      <div className="mt-6">
        <div className="flex justify-between text-sm font-bold"><span>Overall progress</span><span className="tabular-nums text-brand">{pct}%</span></div>
        <div className="mt-2 h-4 rounded-full bg-canvas shadow-[inset_0_2px_4px_rgba(11,42,36,.12)]" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Overall progress">
          <div className="h-full rounded-full bg-gradient-to-r from-[#FFB020] via-[#1D9E75] to-[#7C5CFF] transition-[width] duration-700 ease-out shadow-[inset_0_2px_0_rgba(255,255,255,.4)]" style={{ width: `${Math.max(pct, 4)}%` }} />
        </div>
      </div>

      <div className="mt-7 grid grid-cols-4 gap-2" role="tablist" aria-label="Passport levels">
        {levels.map((l, i) => {
          const isDone = unlocked(i) && levelDone(l);
          const open = unlocked(i);
          const th = themes[l.theme];
          return (
            <button key={l.id} type="button" role="tab" aria-selected={sel === i} onClick={() => setSel(i)}
              className={`group flex flex-col items-center gap-2 rounded-2xl py-3 transition-colors ${sel === i ? 'bg-canvas' : 'hover:bg-canvas/60'}`}>
              <span className={`relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full transition-transform duration-300 group-active:scale-95 ${fresh === l.id ? 'anim-pop' : ''}`}
                style={{
                  background: isDone ? th.tint : open ? th.surface : '#EEF2F1',
                  boxShadow: isDone ? `inset 0 3px 0 rgba(255,255,255,.35), inset 0 -4px 0 rgba(0,0,0,.15), 0 12px 20px -12px ${th.tint}` : 'inset 2px 2px 5px rgba(255,255,255,.9), inset -3px -3px 6px rgba(11,42,36,.08)',
                  outline: sel === i && !isDone ? `2px dashed ${th.tint}` : 'none', outlineOffset: 3,
                }}>
                {open ? <l.Icon size={28} weight={isDone ? 'fill' : 'duotone'} color={isDone ? '#fff' : th.tint} aria-hidden="true" /> : <Lock size={24} weight="bold" color="#8AA19B" aria-hidden="true" />}
                {isDone && <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow"><Check size={14} weight="bold" color={th.ink} aria-hidden="true" /></span>}
              </span>
              <span className={`text-xs sm:text-sm font-bold ${open ? 'text-ink' : 'text-muted'}`}>{l.name}<span className="sr-only">{isDone ? ', earned' : open ? ', in progress' : ', locked'}</span></span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" aria-label={`${L.name} milestones`} className="mt-5 rounded-3xl p-4 sm:p-5" style={{ background: t.surface }}>
        {unlocked(sel) ? (
          <ul className="grid gap-2.5">
            {L.steps.map(([id, label]) => {
              const on = done.has(id);
              return (
                <li key={id}>
                  <label className={`flex min-h-[52px] items-center gap-3 rounded-2xl bg-white/85 px-4 py-3 font-semibold transition-all active:scale-[.99] ${on ? 'text-ink' : 'text-ink/80 hover:bg-white'}`}
                    style={{ boxShadow: 'inset 0 -3px 0 rgba(11,42,36,.06)' }}>
                    <input type="checkbox" className="peer sr-only" checked={on} onChange={() => toggle(L, sel, id)} />
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-all peer-focus-visible:ring-4 peer-focus-visible:ring-[#FFB020]"
                      style={{ background: on ? t.tint : '#fff', boxShadow: on ? 'inset 0 -2px 0 rgba(0,0,0,.18)' : `inset 0 0 0 2px ${t.tint}55` }}>
                      {on && <Check size={16} weight="bold" color="#fff" aria-hidden="true" />}
                    </span>
                    <span className={on ? 'line-through decoration-2 decoration-ink/25' : ''}>{label}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="flex items-center gap-2 px-1 py-3 font-semibold" style={{ color: t.ink }}>
            <Lock size={18} weight="bold" aria-hidden="true" /> Finish {levels[sel - 1].name} to unlock {L.name}.
          </p>
        )}
      </div>

      <div aria-live="polite" className="pointer-events-none absolute inset-x-5 bottom-5 flex justify-center">
        {toast && (
          <p className="anim-pop inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white shadow-xl">
            <Sparkle size={18} weight="fill" color="#FFB020" aria-hidden="true" /> {toast}
          </p>
        )}
      </div>
    </div>
  );
}
