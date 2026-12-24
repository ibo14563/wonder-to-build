import Link from 'next/link';
import Board from '../../components/Board';
import KitSpread from '../../components/KitSpread';
import Simulator from '../../components/Simulator';
import { lesson, methods, outcomes, shape, units } from '../../lib/course';
import { cohort } from '../../lib/site';

export const metadata = { title: 'The course', description: `Ten weeks and ${shape.lessons} lessons, from a first LED to a public demo: what students build, how a lesson runs, and what’s in the kit.` };

const month = cohort.start.split(' ')[0];

export default function Course() {
  return (
    <>
      <section className="top mist">
        <div className="wrap halves">
          <div>
            <h1>Ten weeks. One working invention.</h1>
            <p className="lead">Students work in pairs with a real Arduino kit. For six weeks they teach a machine to light up, sense and move. Then they find a problem worth solving, and build the fix.</p>
            <div className="acts"><Link href="/join" className="btn">Join the {month} course</Link><a href="#try" className="link">Try three builds first</a></div>
          </div>
          <figure>
            <Board id="final" stage={5} live label="An example of a finished project: the course board with every part added, and a card that says who it helps, how it works, what was tested and who helped." />
            <figcaption className="fine">An example of a finished project.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <h2>Five units, {shape.lessons} lessons</h2>
            <p className="lead">Two lessons a week, {shape.minutes} minutes each. The first builds something new. The second makes it your own.</p>
          </div>
          <ol className="rows units">
            {units.map((u) => (
              <li key={u.id} id={u.id}>
                <p className="units-when">{u.weeks}</p>
                <div>
                  <h3>{u.title}</h3>
                  <p className="units-q">{u.q}</p>
                  <p>{u.about}</p>
                </div>
                <ol className="lessons">{u.lessons.map((t, i) => <li key={t}><b>{(u.n - 1) * 4 + i + 1}</b>{t}</li>)}</ol>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section mist" id="try">
        <div className="wrap">
          <div className="head">
            <h2>Try three of the builds</h2>
            <p className="lead">A sensor measures something. Your code decides what happens next. Move the slider, then change the number in the code.</p>
          </div>
          <Simulator />
          <p className="fine">A simulation, simplified from Lessons 7, 11 and 12. In class it’s real parts on a real board.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <h2>{shape.minutes} minutes, and most of them building</h2>
          </div>
          <ol className="clock">
            {lesson.map(([m, t, d, build]) => <li key={t} className={build ? 'is-build' : ''}><span className="min">{m}</span><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <h2>What every student can do by the end</h2>
          <ul className="outcomes">{outcomes.map(([a, b]) => <li key={a}><strong>{a}</strong> {b}</li>)}</ul>
        </div>
      </section>

      <section className="section mist" id="kit">
        <div className="wrap split">
          <div>
            <h2>One kit for every pair</h2>
            <p className="lead">Kits stay with us and are reused for every group. That keeps the course affordable to run.</p>
          </div>
          <KitSpread />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2>Why we teach it this way</h2>
            <p className="lead">Each routine is there because research says it helps.</p>
          </div>
          <ul className="methods">{methods.map(([t, d, s]) => <li key={t}><h3>{t}</h3><p>{d}</p><cite>{s}</cite></li>)}</ul>
        </div>
      </section>

      <section className="section mist">
        <div className="wrap end"><h2>No experience needed. Just a question.</h2><Link href="/join" className="btn">Join the {month} course</Link></div>
      </section>
    </>
  );
}
