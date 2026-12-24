import Link from 'next/link';
import CourseBoard from '../components/CourseBoard';
import LoopHero from '../components/LoopHero';
import Passport from '../components/Passport';
import Photo from '../components/Photo';
import Street from '../components/Street';
import { shape } from '../lib/course';
import { parentQs } from '../lib/join';
import { cohort } from '../lib/site';

const month = cohort.start.split(' ')[0];

const facts = [
  ['First course', cohort.start],
  ['Length', `${cohort.weeks} weeks, ${shape.lessons} lessons`],
  ['Where', cohort.place],
  ['Run with', cohort.with],
  ['Experience needed', 'None'],
];

const doors = [
  ['/join', 'Students', 'No experience needed, and no parts to buy.', `Join the ${month} course`],
  ['/join#school', 'Schools', 'A free workshop at your school. We bring the instructor and the lesson.', 'Ask for a workshop'],
  ['/partners', 'Partners', 'Equip a class, host a group, or lend an engineer for an hour.', 'See how it works'],
];

export default function Home() {
  return (
    <>
      <section className="hero on-navy" id="light">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <h1>Build something the world has never seen.</h1>
            <p className="lead">Hands-on electronics and code for students aged {cohort.ages}, at Impact Hub Duhok. Learn circuits, sensors and Arduino, then invent something of your own.</p>
            <div className="acts">
              <Link href="/join" className="btn">Join the {month} course</Link>
              <Link href="/join#school" className="btn btn-line">Bring us to your school</Link>
            </div>
          </div>
          <LoopHero />
        </div>
        <dl className="wrap hero-facts">
          {facts.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
        </dl>
      </section>

      <section className="section">
        <div className="wrap halves wide-photo">
          <Photo name="students-robot" alt="Students gather around Ibrahim as he holds up a small robot car" caption="Ibrahim Hama Ahmed, who started Wonder to Build, at our pilot in Duhok." sizes="(max-width: 899px) 92vw, 700px" />
          <div className="proof-text">
            <h2>It started with one day.</h2>
            <p>About 20 students, three of their teachers and 14 volunteers spent a day on circuits and code at Duhok British International School.</p>
            <p>That day showed us students want this. It couldn’t show how much they’d learned, because one day is too short. So the next step is {cohort.weeks} weeks, with a quiz at the start and the end.</p>
            <div className="acts"><Link href="/impact" className="link">What we learned, and what we’ll measure</Link></div>
          </div>
        </div>
      </section>

      <section className="section mist" id="course">
        <div className="wrap">
          <div className="head">
            <h2>One board. It grows for ten weeks.</h2>
            <p className="lead">Nothing gets taken apart between lessons. Every unit adds parts to the same board, until it can light up, notice things and move. Then students use it to help a real person.</p>
          </div>
          <CourseBoard />
          <div className="acts"><Link href="/course" className="btn">See all {shape.lessons} lessons</Link></div>
        </div>
      </section>

      <Street />

      <section className="section" id="passport">
        <div className="wrap">
          <div className="head">
            <h2>If you can’t explain it, you didn’t build it.</h2>
            <p className="lead">So explain it. Each right answer earns a stamp, the same five our students collect.</p>
          </div>
          <Passport />
        </div>
      </section>

      <section className="section mist" id="parents">
        <div className="wrap split">
          <h2>What parents ask first</h2>
          <div className="faq">
            {parentQs.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
            <div className="acts"><Link href="/join#parent" className="link">Ask us something else</Link></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <ul className="rows ways-in">
            {doors.map(([to, t, d, go]) => <li key={t}><Link href={to}><h2>{t}</h2><p>{d}</p><span className="link">{go}</span></Link></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
