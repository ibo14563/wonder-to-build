import A, { img } from '../components/A';
import LoopHero from '../components/LoopHero';
import Street from '../components/Street';
import Simulator from '../components/Simulator';
import CoursePath from '../components/CoursePath';
import { cohort, pilot } from '../lib/site';

export default function Home() {
  return (
    <>
      <section className="hero">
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

      <section className="band">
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

      <section className="band red joke">
        <div className="wrap">
          <h2 className="big">If you can’t explain it, you didn’t build it.</h2>
          <div className="cols-2">
            <p><strong>Ibrahim, who started Wonder to Build, learned electronics from YouTube.</strong> A video is a good way to begin. The interesting part comes when you close it.</p>
            <p>Can you change the circuit? Can you fix it when it breaks? Can you say why it works? AI can hand you a whole project now, so those questions matter more than ever. They’re what we teach.</p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap pilot">
          <div className="pilot-pics">
            <img src={img('students-robot.jpg')} alt="Students gather around Ibrahim as he holds up a small robot car" width="1024" height="768" loading="lazy" />
            <img src={img('students-tablets.jpg')} alt="Students follow along on tablets" width="1024" height="768" loading="lazy" />
          </div>
          <div>
            <h2>One day wasn’t enough.</h2>
            <p className="lead">Our pilot was a single day at Duhok British International School. Students built circuits and wrote code. A day can start something, but it can’t show how much they learned. That’s why the next step is ten weeks, with a quiz at the start and the end.</p>
            <dl className="nums">{pilot.map(([n, l]) => <div key={l}><dt>{l}</dt><dd>{n}</dd></div>)}</dl>
            <A href="/impact" className="link">What we learned, and what we’ll measure next</A>
          </div>
        </div>
      </section>

      <section className="doors">
        <A href="/join" className="door door-sun"><h2>Students</h2><p>No experience needed, and no parts to buy. Parents, your answers are in here too.</p><span>See the course details</span></A>
        <A href="/join#school" className="door door-blue"><h2>Schools</h2><p>One day, one room. We bring the instructor and run a Spark Workshop with your students.</p><span>Ask for a workshop</span></A>
        <A href="/join#help" className="door door-navy"><h2>Helpers</h2><p>Engineers, teachers and university students: help a table of teenagers get unstuck.</p><span>Volunteer with us</span></A>
      </section>
    </>
  );
}
