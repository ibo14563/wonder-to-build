import Link from 'next/link';
import Photo from '../../components/Photo';
import { cohort } from '../../lib/site';

export const metadata = { title: 'Impact', description: 'What our pilot showed, and how we’ll measure the first full course.' };

// Numbers and colors are the official ones for the UN Sustainable Development Goals.
const goals = [
  ['4', 'Quality education', '#C5192D', 'Practical engineering skills that sit beside the school curriculum.'],
  ['9', 'Industry, innovation and infrastructure', '#B93E0A', 'Students move from using technology to designing it.'],
  ['10', 'Reduced inequalities', '#C70F5B', 'Shared kits and free simulators, so cost decides less.'],
  ['17', 'Partnerships for the goals', '#19486A', 'Schools, a university and a local innovation hub, working together.'],
];

const measures = [
  ['Lesson 1', 'A short quiz shows what students already know.'],
  ['Every lesson', 'One exit question shows what stuck, and what needs another try the next time.'],
  ['Lesson 19', 'The same quiz again, before Demo Day.'],
];

export default function Impact() {
  return (
    <>
      <section className="top on-navy">
        <div className="wrap"><h1>Small numbers. All of them real.</h1><p className="lead">We’re at the beginning, and we’d rather show you an honest 20 than an impressive guess.</p></div>
      </section>

      <section className="section">
        <div className="wrap halves wide-photo">
          <Photo name="students-workshop" alt="Students stand around a table with an orange robotic arm" caption="The pilot at Duhok British International School." eager />
          <div className="proof-text">
            <h2>The pilot</h2>
            <p>About 20 students spent a day on circuits and code, with three of their teachers beside them and 14 volunteers helping. Everyone received a certificate of participation from the American University of Kurdistan, and the top three in the closing quiz each won an Arduino starter kit.</p>
            <p>It showed us that students want this. It couldn’t show how much they learned or remembered, because one day is too short and we didn’t measure it. The ten-week course is built to answer that.</p>
          </div>
        </div>
      </section>

      <section className="section mist">
        <div className="wrap">
          <div className="head"><h2>What we’ll measure from {cohort.start}</h2><p className="lead">Every group, every time, so schools and supporters can see what changed.</p></div>
          <ol className="measure">{measures.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
          <p className="lead after">Our goal is to reach <strong>150 students</strong> through repeated courses and one-day school workshops. We’ll publish the results here, whatever they say.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <h2>The global goals behind it</h2>
          <ul className="rows goals">{goals.map(([n, t, c, d]) => <li key={n}><b style={{ background: c }}>{n}</b><div><h3>{t}</h3><p>{d}</p></div></li>)}</ul>
        </div>
      </section>

      <section className="section mist"><div className="wrap end"><h2>Help us reach the next classroom.</h2><Link href="/join#school" className="btn">Bring us to your school</Link></div></section>
    </>
  );
}
