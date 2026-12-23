import A, { img, Scene } from '../../components/A';
import { site, cohort } from '../../lib/site';

export const metadata = { title: 'Our story', description: 'How a student from Qalladizah started a place for teenagers in Kurdistan to build original things.' };

const steps = [
  ['The pilot', 'One day at Duhok British International School, with 20 students and 14 volunteers.', 1],
  ['2026', 'Ibrahim becomes a Community Engagement Exchange Fellow and founds Wonder to Build during the fellowship.', 1],
  ['November 2026', 'We meet the AUK CAPA and Impact Hub Duhok teams and shape a ten-week course together. The curriculum gets written.', 1],
  ['Now', 'Our office is at Impact Hub Duhok. Five volunteers have joined, and Wonder to Build is being registered as an organization in the Kurdistan Region.', 1],
  [cohort.start, 'The first full course starts at Impact Hub Duhok.', 0],
  ['After that', 'More courses, one-day workshops in schools, and teachers who can run it without us.', 0],
];

export default function OurStory() {
  return (
    <>
      <section className="top red story-top">
        <div className="wrap split">
          <div><h1>It started with a question nobody was asking.</h1><p className="lead">Did you design this, or did you copy it?</p></div>
          <img src={img('founder-lab.jpg')} alt="Ibrahim Hama Ahmed working on a circuit in a university lab" width="1024" height="683" />
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <div><h2>Ibrahim’s story</h2><Scene name="start" className="under" alt="A boy in a mountain town at night, learning to light an LED from a video" /></div>
          <div className="read">
            <p>Ibrahim Hama Ahmed grew up in Qalladizah, a mountain town in the Kurdistan Region of Iraq. There was no makerspace and no electronics class, so he learned from YouTube.</p>
            <p>Later, studying Electronics and Telecommunications Engineering at the American University of Kurdistan, he kept seeing the same thing. Talented young people rebuilt existing projects, called them inventions, and were praised for it. Then AI arrived, and students could hand in whole projects they couldn’t explain.</p>
            <p>It was never about talent. Nobody had shown them what original work looks like, or given them a way to get there.</p>
            <p>In 2026 he became a Community Engagement Exchange Fellow and turned that idea into Wonder to Build. He also hosts <em>Future Frontiers</em>, a science and technology show on Leopard Radio, and will coach in Impact Hub Duhok’s Inventors Program.</p>
          </div>
        </div>
      </section>
      <section className="band sun">
        <div className="wrap cols-2 mv">
          <div><h2>What we do</h2><p className="lead">Give teenagers the tools, the method and the confidence to make something that’s truly theirs.</p></div>
          <div><h2>What we want</h2><p className="lead">A generation in Kurdistan known for what it creates, not what it copies.</p></div>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <h2>So far, and next</h2>
          <ol className="steps">{steps.map(([w, t, d]) => <li key={w} className={d ? 'done' : ''}><strong>{w}</strong><p>{t}</p></li>)}</ol>
        </div>
      </section>
      <section className="band navy last">
        <div className="wrap split">
          <h2>Where we stand</h2>
          <div className="read"><p>{site.status} Until that’s finished, we don’t collect donations.</p><p><A href="/partners" className="link">How partners help today</A></p></div>
        </div>
      </section>
    </>
  );
}
