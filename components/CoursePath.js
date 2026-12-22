'use client';
import { useEffect, useRef } from 'react';
import UnitArt from './UnitArt';
import { units } from '../lib/course';

// The five units, joined by one wire. As you scroll the wire reaches each unit and its light comes on.
export default function CoursePath() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    el.classList.add('is-live');
    const items = [...el.querySelectorAll('.unit')];
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const mark = innerHeight * 0.62;
      el.style.setProperty('--p', Math.max(0, Math.min(1, (mark - r.top) / r.height)).toFixed(4));
      items.forEach((i) => i.classList.toggle('on', i.getBoundingClientRect().top + 40 < mark));
    };
    const on = () => { raf ||= requestAnimationFrame(update); };
    update();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <ol className="path" ref={ref}>
      {units.map((u) => (
        <li key={u.id} className="unit">
          <span className="unit-led" aria-hidden="true" />
          <div className="unit-art"><UnitArt id={u.id} /></div>
          <div className="unit-text">
            <p className="unit-week">Week {u.n}</p>
            <h3>{u.title}</h3>
            <p className="unit-q">{u.q}</p>
            <p className="unit-builds">{u.builds.map((b, i) => (i ? b[0].toLowerCase() + b.slice(1) : b)).join(', ')}.</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
