import A, { img } from '../components/A';
import LoopHero from '../components/LoopHero';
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

      <section className="band">
        <div className="wrap">
          <div className="head">
            <h2>Sense. Think. Act.</h2>
            <p className="lead">Every smart device notices something, decides, then does something. These are three builds from the course. Move the slider, then change the number in the code.</p>
          </div>
          <Simulator />
          <p className="fine">A simulation, simplified from Sessions 4 and 6. In class it’s real parts on a real board.</p>
        </div>
      </section>

      <section className="band navy path-band">
        <div className="wrap path-grid">
          <div className="path-head">
            <h2>From first light to your own invention.</h2>
            <p className="lead">Five units teach the building blocks. After that, teams spend the second half of the course on a bigger project for a real person.</p>
            <A href="/course" className="btn btn-sun">See the whole course</A>
          </div>
          <CoursePath />
        </div>
      </section>

      <section className="band red joke">
        <div className="wrap">
          <p className="big">Reset a Facebook password and people call you a hacker. Copy a circuit from YouTube and they call you an inventor.</p>
          <div className="cols-2">
            <p>The joke is funny because it’s true. Nobody asks: did you design this? Do you know why it works? Could you build a different one? And now AI can hand you a whole project you can’t explain.</p>
            <p>So we teach the part that’s missing. Every student can say what they built, what they changed, what broke and who or what helped. <strong>If you can’t explain it, you didn’t build it.</strong></p>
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
            <h2>We’ve tried it. It worked.</h2>
            <p className="lead">Our pilot was one day at Duhok British International School. Students built, coded and sat a quiz, and everyone left with a certificate from the American University of Kurdistan.</p>
            <dl className="nums">{pilot.map(([n, l]) => <div key={l}><dt>{l}</dt><dd>{n}</dd></div>)}</dl>
            <A href="/impact" className="link">What we learned, and what we’ll measure next</A>
          </div>
        </div>
      </section>

      <section className="doors">
        <A href="/join" className="door door-sun"><h2>Students</h2><p>No experience, no laptop of your own, no parts to buy. Bring a question.</p><span>Join a course</span></A>
        <A href="/join#school" className="door door-blue"><h2>Schools</h2><p>One day, one room. We bring the instructor and run a Spark Workshop with your students.</p><span>Ask for a workshop</span></A>
        <A href="/join#help" className="door door-navy"><h2>Helpers</h2><p>Engineers, teachers and university students: help a table of teenagers get unstuck.</p><span>Volunteer with us</span></A>
      </section>
    </>
  );
}
