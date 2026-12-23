import A, { img, Scene } from '../../components/A';
import { site, cohort } from '../../lib/site';

export const metadata = { title: 'Partners', description: 'Equip a class, host a group or lend an engineer. How companies, universities and organizations work with Wonder to Build in Duhok.' };

const ways = [
  ['Equip a class', 'Ten Arduino kits and ten laptops serve a group of 20. Students work in pairs, and the next group uses the same kits again.'],
  ['Host a group', 'We need five tables of four, power for ten laptops and a projector. We bring the lessons and the instructor.'],
  ['Lend an engineer', 'One hour with a class, in the room or on a video call. Tell students what you do and how you got there.'],
];
const promise = [
  ['Results, good or bad', 'Every course group takes the same quiz on the first day and the last. We publish what we find.'],
  ['A course that’s already written', 'Lesson plans, slides, a student notebook and 28 code examples for the first five weeks.'],
  ['Care with students', 'We photograph faces only with a parent’s written permission, and never add a name.'],
];

export default function Partners() {
  return (
    <>
      <section className="top blue story-top">
        <div className="wrap split">
          <div>
            <h1>Help Duhok’s next inventors get started.</h1>
            <p className="lead">We teach teenagers to build electronics, write code and solve a real problem for someone they know. Partners help us reach the next classroom.</p>
            <div className="acts"><A href="/join#partner" className="btn">Talk to us</A></div>
          </div>
          <img className="scene" src={img('units/show-1120.webp')} alt="Four students show their water tank gauge to a baker, a grandmother and a cat" width="1536" height="1120" />
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2 className="gap">Three ways to work with us</h2>
          <ol className="ways">{ways.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div>
      </section>
      <section className="band sun">
        <div className="wrap">
          <h2 className="gap">What you can count on</h2>
          <ul className="ways">{promise.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <h2>Already with us</h2>
          <dl className="with">
            <div><dt>AUK CAPA</dt><dd>The American University of Kurdistan’s Center for Academic and Professional Advancement. We run the {cohort.start} course together.</dd></div>
            <div><dt>Impact Hub Duhok</dt><dd>Home to our office and the first course.</dd></div>
            <div><dt>Duhok British International School</dt><dd>Hosted our pilot workshop, with 20 students and three of their teachers.</dd></div>
          </dl>
        </div>
      </section>
      <section className="band navy">
        <div className="wrap cols-2 mid">
          <div><h2>If you left Kurdistan and built something</h2><div className="read"><p>You know the talent in the classrooms back home. An hour on a video call with a group of teenagers in Duhok, telling them how you got there, is worth a lot.</p><p><A href="/join#help" className="link">Offer to talk to a class</A></p></div></div>
          <Scene name="help" alt="An engineer on a video call answers questions from four students" />
        </div>
      </section>
      <section className="band soft last">
        <div className="wrap split">
          <h2>About money</h2>
          <div className="read"><p>We don’t take donations of money yet. {site.status} We’ll open donations when every gift can get a proper receipt.</p><p>Until then, equipment, space and time help just as much.</p></div>
        </div>
      </section>
    </>
  );
}
