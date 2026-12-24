'use client';
import { useEffect, useRef, useState } from 'react';
import Board from './Board';
import { units } from '../lib/course';

// One board that grows. The drawing stays in view while the five units scroll past it,
// and each unit adds its parts, in the order students add them.
export default function CourseBoard() {
  const [stage, setStage] = useState(1);
  const [live, setLive] = useState(false);
  const root = useRef(null);

  useEffect(() => {
    const steps = [...root.current.querySelectorAll('.step')];
    const wide = matchMedia('(min-width: 1000px)');
    let watch;
    const start = () => {
      watch?.disconnect();
      // On a phone the drawing covers the top half, so read the line lower down.
      const line = wide.matches ? '-50% 0px -50% 0px' : '-72% 0px -28% 0px';
      watch = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setStage(+e.target.dataset.n)), { rootMargin: line });
      steps.forEach((s) => watch.observe(s));
    };
    start();
    wide.addEventListener('change', start);
    // Nothing moves while the board is off screen.
    const seen = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    seen.observe(root.current.querySelector('.grow-pic'));
    return () => { watch.disconnect(); seen.disconnect(); wide.removeEventListener('change', start); };
  }, []);

  const u = units[stage - 1];
  return (
    <div className="grow" ref={root}>
      <figure className="grow-pic">
        <Board stage={stage} live={live} label={`The course board in ${u.weeks.toLowerCase()}. ${u.board}`} />
        <figcaption><ol className="ticks" aria-hidden="true">{units.map((x) => <li key={x.n} className={x.n <= stage ? 'is-on' : ''} />)}</ol><span>{u.board}</span></figcaption>
      </figure>
      <ol className="grow-steps">
        {units.map((x) => (
          <li key={x.id} className={`step ${x.n === stage ? 'is-now' : ''}`} data-n={x.n}>
            <p className="step-when">{x.weeks}</p>
            <h3>{x.title}</h3>
            <p className="step-q">{x.q}</p>
            <p>{x.about}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
