import A, { img, Scene } from '../components/A';
import LoopHero from '../components/LoopHero';
import Street from '../components/Street';
import Passport from '../components/Passport';
import Simulator from '../components/Simulator';
import CoursePath from '../components/CoursePath';
import { cohort, pilot } from '../lib/site';
import { parentQs } from '../lib/join';

export default function Home() {
  return (
    <>
      <section className="hero" id="light">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <h1>Build something the world has never seen.</h1>
            <p className="lead">Hands-on electronics and code for students aged {cohort.ages}, at Impact Hub Duhok. Learn circuits, sensors and Arduino, then invent something of your own.</p>
            <div className="acts">
              <A href="/join" className="btn">Join the {cohort.start.split(' ')[0]} course</A>
              <A href="/join#school" className="btn btn-line">Bring us to your school</A>
            </div>
          </div>
          <LoopHero />
        </div>
      </section>

      <section className="strip" aria-label="The next course">
        <dl className="wrap">
          <div><dt>First course</dt><dd>{cohort.start}</dd></div>
          <div><dt>How long</dt><dd>{cohort.weeks} weeks</dd></div>
          <div><dt>Where</dt><dd>{cohort.place}</dd></div>
          <div><dt>Run with</dt><dd>{cohort.with}</dd></div>
          <div><dt>Experience needed</dt><dd>None</dd></div>
        </dl>
      </section>

      <Street />

      <section className="band" id="try">
        <div className="wrap">
          <div className="head">
            <h2>Sense. Think. Act.</h2>
            <p className="lead">A sensor measures something. Your code decides what happens next. Try three builds from the course: move the slider, then change the number in the code.</p>
          </div>
          <Simulator />
          <p className="fine">A simulation, simplified from Sessions 4 and 6. In class it’s real parts on a real board.</p>
        </div>
      </section>

      <section className="band navy path-band">
        <div className="wrap path-grid">
          <div className="path-head">
            <h2>From first light to your own invention.</h2>
            <p className="lead">First you’ll build lights, alarms and moving parts. Then you’ll use them to help a real person.</p>
            <A href="/course" className="btn btn-sun">See the whole course</A>
          </div>
          <CoursePath />
        </div>
      </section>

      <section className="band red joke" id="passport">
        <div className="wrap">
          <h2 className="big">If you can’t explain it, you didn’t build it.</h2>
          <p className="lead">So explain it. Each right answer earns a stamp, the same five our students collect.</p>
          <Passport />
        </div>
      </section>

      <section className="band">
        <div className="wrap pilot">
          <figure className="pilot-pic">
            <img src={img('students-robot.jpg')} alt="Students gather around Ibrahim as he holds up a small robot car" width="1024" height="768" loading="lazy" />
            <figcaption>Ibrahim Hama Ahmed, who started Wonder to Build, at our pilot in Duhok.</figcaption>
          </figure>
          <div>
            <h2>One day wasn’t enough.</h2>
            <p className="lead">Our pilot was a single day at Duhok British International School. It started something, but a day can’t show how much students learned. So the next step is ten weeks, with a quiz at the start and the end.</p>
            <dl className="nums">{pilot.map(([n, l]) => <div key={l}><dt>{l}</dt><dd>{n}</dd></div>)}</dl>
            <A href="/impact" className="link">What we learned, and what we’ll measure next</A>
          </div>
        </div>
      </section>

      <section className="band soft" id="parents">
        <div className="wrap split">
          <div>
            <h2>What parents ask first</h2>
            <Scene name="join" className="under" alt="A mother and her son are welcomed at the workshop door" />
          </div>
          <div className="faq">
            {parentQs.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
            <A href="/join#parent" className="btn">Ask us something else</A>
          </div>
        </div>
      </section>

      <section className="doors">
        <A href="/join" className="door door-sun"><h2>Students</h2><p>No experience needed, and no parts to buy.</p><span>Join the {cohort.start.split(' ')[0]} course</span></A>
        <A href="/join#school" className="door door-blue"><h2>Schools</h2><p>A free workshop at your school. We bring the instructor and the lesson.</p><span>Ask for a workshop</span></A>
        <A href="/partners" className="door door-navy"><h2>Partners</h2><p>Equip a class, host a group, or lend an engineer for an hour.</p><span>See how it works</span></A>
      </section>
    </>
  );
}
