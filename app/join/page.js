import JoinForm from '../../components/JoinForm';
import { cohort } from '../../lib/site';

export const metadata = { title: 'Join', description: 'Join the ten-week course, ask for a school workshop, or volunteer.' };

export default function Join() {
  return (
    <section className="join">
      {['student', 'school', 'help'].map((i) => <span key={i} id={i} className="anchor" />)}
      <div className="wrap split">
        <div>
          <h1>Pull up a chair.</h1>
          <p className="lead">Tell us who you are and we’ll take it from there.</p>
          <dl className="facts">
            <div><dt>Next course</dt><dd>{cohort.start}, {cohort.weeks} weeks</dd></div>
            <div><dt>Place</dt><dd>{cohort.place}</dd></div>
            <div><dt>Ages</dt><dd>{cohort.ages}</dd></div>
            <div><dt>Bring</dt><dd>A question you’d like to answer. We have the kits.</dd></div>
          </dl>
        </div>
        <JoinForm />
      </div>
    </section>
  );
}
