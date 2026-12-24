import Link from 'next/link';
import Photo from '../../components/Photo';
import { cohort, site } from '../../lib/site';

export const metadata = { title: 'Our story', description: 'How a student from Qalladizah started a place for teenagers in Kurdistan to build original things.' };

const steps = [
  ['The pilot', 'One day at Duhok British International School, with 20 students and 14 volunteers.', true],
  ['2026', 'Ibrahim becomes a Community Engagement Exchange Fellow and founds Wonder to Build during the fellowship.', true],
  ['November 2026', 'We meet the AUK CAPA and Impact Hub Duhok teams and shape a ten-week course together. The curriculum gets written.', true],
  ['Now', 'Our office is at Impact Hub Duhok. Five volunteers have joined, and Wonder to Build is being registered as an organization in the Kurdistan Region.', true],
  [cohort.start, 'The first full course starts at Impact Hub Duhok.'],
  ['After that', 'More courses, one-day workshops in schools, and teachers who can run it without us.'],
];

export default function OurStory() {
  return (
    <>
      <section className="top on-navy">
        <div className="wrap halves">
          <div><h1>It started with a question nobody was asking.</h1><p className="lead">Did you design this, or did you copy it?</p></div>
          <Photo name="founder-lab" alt="Ibrahim Hama Ahmed working on a circuit in a university lab" eager />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <h2>Ibrahim’s story</h2>
          <div className="prose-text">
            <p>Ibrahim Hama Ahmed grew up in Qalladizah, a mountain town in the Kurdistan Region of Iraq. There was no makerspace and no electronics class, so he learned from YouTube.</p>
            <p>Later, studying Electronics and Telecommunications Engineering at the American University of Kurdistan, he kept seeing the same thing. Talented young people rebuilt existing projects, called them inventions, and were praised for it. Then AI arrived, and students could hand in whole projects they couldn’t explain.</p>
            <p>It was never about talent. Nobody had shown them what original work looks like, or given them a way to get there.</p>
            <p>In 2026 he became a Community Engagement Exchange Fellow and turned that idea into Wonder to Build. He also hosts <em>Future Frontiers</em>, a science and technology show on Leopard Radio, and will coach in Impact Hub Duhok’s Inventors Program.</p>
          </div>
        </div>
      </section>

      <section className="section mist">
        <div className="wrap halves">
          <Photo name="hero-teaching" alt="Ibrahim explains an idea with his hands while students and teachers listen" caption="Teaching at the pilot." />
          <div className="proof-text">
            <h2>What we do</h2>
            <p>Give teenagers the tools, the method and the confidence to make something that’s truly theirs.</p>
            <h2 className="after">What we want</h2>
            <p>A generation in Kurdistan known for what it creates, not what it copies.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <h2>So far, and next</h2>
          <ol className="steps">{steps.map(([w, t, done]) => <li key={w} className={done ? 'done' : ''}><strong>{w}</strong><p>{t}</p></li>)}</ol>
        </div>
      </section>

      <section className="section mist">
        <div className="wrap split">
          <h2>Where we stand</h2>
          <div className="prose-text"><p>{site.status} Until that’s finished, we don’t collect donations.</p><p><Link href="/partners" className="link">How partners help today</Link></p></div>
        </div>
      </section>
    </>
  );
}
