import A from '../../components/A';
import UnitArt from '../../components/UnitArt';
import { cohort } from '../../lib/site';
import { units, outcomes, session, methods, kit } from '../../lib/course';

export const metadata = { title: 'The course', description: 'Ten weeks from a first LED to a public demo: what students build, how a session runs, and what’s in the kit.' };

export default function Course() {
  return (
    <>
      <section className="top sun">
        <div className="wrap">
          <h1>Ten weeks. One working invention.</h1>
          <p className="lead">Students work in pairs with a real Arduino kit. Units 1 to 3 teach a machine to light up, sense and move. After that, they find a problem worth solving and build the fix.</p>
          <div className="acts"><A href="/join" className="btn">Join the {cohort.start.split(' ')[0]} course</A></div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Weeks 1 to 5: the Builder Course</h2>
          <ol className="units">
            {units.map((u) => (
              <li key={u.id} id={u.id}>
                <UnitArt id={u.id} />
                <div>
                  <h3>{u.n}. {u.title}</h3>
                  <p className="unit-q">{u.q}</p>
                </div>
                <div>
                  <h4>You build</h4>
                  <ul>{u.builds.map((b) => <li key={b}>{b}</li>)}</ul>
                </div>
                <div>
                  <h4>Sessions</h4>
                  <ul>{u.sessions.map(([n, t]) => <li key={n}>{n}. {t}</li>)}</ul>
                  <p className="stamp">{u.stamp} stamp</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band blue">
        <div className="wrap cols-2 studio">
          <div>
            <h2>Weeks 6 to 10: Maker Studio</h2>
            <p className="lead">A bigger team project for a real person, students teaching younger students, and a public Maker Market at the end.</p>
          </div>
          <p>We’re still writing this half with our partners, so details may change before the course starts. The first five weeks are fully written: lesson plans, slides, a student notebook and 28 code examples.</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head"><h2>Two hours, minute by minute</h2><p className="lead">Every session has the same shape, so students spend their energy on building.</p></div>
          <ol className="clock">
            {session.map(([m, t, d, c]) => <li key={t} className={`c-${c}`} style={{ '--m': m }}><strong>{t}</strong><span>{m} min</span><p>{d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="band soft">
        <div className="wrap split">
          <h2>What every student can do by the end</h2>
          <ul className="outcomes">{outcomes.map(([a, b]) => <li key={a}><strong>{a}</strong> {b}</li>)}</ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head"><h2>Why we teach it this way</h2><p className="lead">Each routine is there because research says it helps.</p></div>
          <ul className="methods">{methods.map(([t, d, s]) => <li key={t}><h3>{t}</h3><p>{d}</p><cite>{s}</cite></li>)}</ul>
        </div>
      </section>

      <section className="band navy" id="kit">
        <div className="wrap split">
          <div>
            <h2>One kit for every pair</h2>
            <p className="lead">Kits stay with us and are reused for every group. That keeps the course affordable to run.</p>
          </div>
          <ul className="kit">{kit.map(([t, n]) => <li key={t}><b>{n}</b>{t}</li>)}</ul>
        </div>
      </section>

      <section className="band sun last">
        <div className="wrap end"><h2>No experience needed. Just a question.</h2><A href="/join" className="btn">Join the {cohort.start.split(' ')[0]} course</A></div>
      </section>
    </>
  );
}
