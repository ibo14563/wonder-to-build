import Link from 'next/link';
import Photo from '../../components/Photo';
import { shape } from '../../lib/course';
import { cohort, site } from '../../lib/site';

export const metadata = { title: 'Partners', description: 'Equip a class, host a group or lend an engineer. How companies, universities and organizations work with Wonder to Build in Duhok.' };

const ways = [
  ['Equip a class', 'Ten Arduino kits and ten laptops serve a group of 20. Students work in pairs, and the next group uses the same kits again.'],
  ['Host a group', 'We need five tables of four, power for ten laptops and a projector. We bring the lessons and the instructor.'],
  ['Lend an engineer', 'One hour with a class, in the room or on a video call. Tell students what you do and how you got there.'],
];
const promises = [
  ['Results, good or bad', 'Every course group takes the same quiz at the start and at the end. We publish what we find.'],
  ['A course that’s already written', `All ${shape.lessons} lessons: a teacher’s guide, slides, a student notebook and 28 code examples.`],
  ['Care with students', 'We photograph faces only with a parent’s written permission, and never add a name.'],
];
const partners = [
  ['AUK CAPA', `The American University of Kurdistan’s Center for Academic and Professional Advancement. We run the ${cohort.start} course together.`],
  ['Impact Hub Duhok', 'Home to our office and the first course.'],
  ['Duhok British International School', 'Hosted our pilot workshop, with 20 students and three of their teachers.'],
];

const Rows = ({ of }) => <ul className="rows">{of.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>;

export default function Partners() {
  return (
    <>
      <section className="top on-navy">
        <div className="wrap halves">
          <div>
            <h1>Help Duhok’s next inventors get started.</h1>
            <p className="lead">We teach teenagers to build electronics, write code and solve a real problem for someone they know. Partners help us reach the next classroom.</p>
            <div className="acts"><Link href="/join#partner" className="btn">Talk to us</Link></div>
          </div>
          <Photo name="volunteer-explaining" alt="A volunteer holds an Arduino and explains a circuit to a table of students" eager />
        </div>
      </section>

      <section className="section"><div className="wrap split"><h2>Three ways to work with us</h2><Rows of={ways} /></div></section>
      <section className="section"><div className="wrap split"><h2>What you can count on</h2><Rows of={promises} /></div></section>
      <section className="section mist"><div className="wrap split"><h2>Already with us</h2><Rows of={partners} /></div></section>

      <section className="section">
        <div className="wrap split">
          <h2>If you left Kurdistan and built something</h2>
          <div className="prose-text"><p>You know the talent in the classrooms back home. An hour on a video call with a group of teenagers in Duhok, telling them how you got there, is worth a lot.</p><p><Link href="/join#help" className="link">Offer to talk to a class</Link></p></div>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <h2>About money</h2>
          <div className="prose-text"><p>We don’t take donations of money yet. {site.status} We’ll open donations when every gift can get a proper receipt.</p><p>Until then, equipment, space and time help just as much.</p></div>
        </div>
      </section>
    </>
  );
}
