import A, { img } from '../../components/A';
import { pilot, cohort } from '../../lib/site';

export const metadata = { title: 'Impact', description: 'Small, real numbers from our pilot, and how we’ll measure the first full course.' };

const goals = [
  ['4', 'Quality education', '#C5192D', 'Practical engineering skills that sit beside the school curriculum.'],
  ['9', 'Industry, innovation and infrastructure', '#D9480F', 'Students move from using technology to designing it.'],
  ['10', 'Reduced inequalities', '#C70F5B', 'Shared kits and free simulators, so cost decides less.'],
  ['17', 'Partnerships for the goals', '#19486A', 'Schools, a university and a local innovation hub, working together.'],
];

export default function Impact() {
  return (
    <>
      <section className="top navy">
        <div className="wrap"><h1>Small numbers. All of them real.</h1><p className="lead">We’re at the beginning, and we’d rather show you an honest 20 than an impressive guess.</p></div>
      </section>
      <section className="band">
        <div className="wrap">
          <dl className="nums nums-big">{pilot.map(([n, l]) => <div key={l}><dt>{l}</dt><dd>{n}</dd></div>)}</dl>
          <div className="cols-2 gap-top">
            <div><h2>The pilot</h2><p>About 20 students at Duhok British International School spent a day on circuits and code, with three of their teachers beside them and 14 volunteers helping. Everyone received a certificate of participation from the American University of Kurdistan. The top three in the closing quiz each won an Arduino starter kit.</p><p>It showed us that students want this. It couldn’t show how much they learned or remembered, because one day is too short and we didn’t measure it. The ten-week course is built to answer that.</p></div>
            <img src={img('students-workshop.jpg')} alt="Students stand around a table with an orange robotic arm" width="1024" height="768" loading="lazy" />
          </div>
        </div>
      </section>
      <section className="band sun">
        <div className="wrap">
          <div className="head"><h2>What we’ll measure from {cohort.start}</h2><p className="lead">Every group, every time, so schools and supporters can see what changed.</p></div>
          <ol className="measure">
            <li><h3>Before</h3><p>A short quiz on day one shows what students already know.</p></li>
            <li><h3>During</h3><p>Exit tickets after each session show what stuck and what needs another try.</p></li>
            <li><h3>After</h3><p>The same quiz again, a survey, and a project each student can explain out loud.</p></li>
          </ol>
          <p className="aim">Our goal is to reach <strong>150 students</strong> through repeated courses and one-day school workshops. We’ll publish the results here, whatever they say.</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2>The global goals behind it</h2>
          <ul className="goals">{goals.map(([n, t, c, d]) => <li key={n} style={{ background: c }}><b>{n}</b><h3>{t}</h3><p>{d}</p></li>)}</ul>
        </div>
      </section>
      <section className="band soft last"><div className="wrap end"><h2>Help us reach the next classroom.</h2><A href="/join#school" className="btn">Bring us to your school</A></div></section>
    </>
  );
}
