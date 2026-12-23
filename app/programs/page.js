import A, { Scene } from '../../components/A';
import { cohort } from '../../lib/site';

export const metadata = { title: 'Programs', description: 'A ten-week course, a one-week camp and a one-day workshop, all from the same curriculum.' };

export default function Programs() {
  return (
    <>
      <section className="top blue">
        <div className="wrap"><h1>One curriculum, three sizes.</h1><p className="lead">Try electronics for a day, a week or ten weeks. You start with a circuit we show you. Stay longer and you design your own.</p></div>
      </section>
      <section className="sizes">
        <article className="size s-day"><div className="wrap"><div className="size-head"><h2>One day</h2><Scene name="day" alt="Two students share a laptop that shows a simple circuit with a red light" /></div><div><h3>Spark Workshop</h3><p>About three and a half hours at your school. Students make their first circuit and code in a simulator, so all you need is a room with a projector, internet, and a laptop or tablet for each pair.</p><p><strong>For schools.</strong> Free.</p><A href="/join#school" className="btn">Ask for a workshop</A></div></div></article>
        <article className="size s-week"><div className="wrap"><div className="size-head"><h2>One week</h2><Scene name="week" alt="Four students build a lamp together at a table full of parts" /></div><div><h3>Maker Camp</h3><p>Five days, two hours a day, one unit each day. Core builds only: a traffic light, a night light, a parking sensor, then a small project to show on the last day.</p><p><strong>For summer programs and youth centers.</strong> Ready to run when a host asks for it.</p><A href="/join#school" className="btn">Host a camp</A></div></div></article>
        <article className="size s-ten"><div className="wrap"><div className="size-head"><h2>Ten weeks</h2><Scene name="ten" alt="Two students fit the lamp they invented at a tea stall while the owner watches" /></div><div><h3>The full course</h3><p>Everything: five units, then a team project for a real person and a public show. Our first group starts in {cohort.start} at {cohort.place}, with CAPA, the American University of Kurdistan’s Center for Academic and Professional Advancement.</p><p><strong>For students aged {cohort.ages}.</strong> No experience needed.</p><div className="acts"><A href="/join" className="btn">Join the course</A><A href="/course" className="link">See what you’ll build</A></div></div></div></article>
      </section>
      <section className="band">
        <div className="wrap split">
          <h2>Later</h2>
          <p className="lead">Once the course is running well, we want to train teachers to run it themselves, hold a yearly invention challenge, and make free videos in Kurdish and English. None of that is open yet.</p>
        </div>
      </section>
    </>
  );
}
