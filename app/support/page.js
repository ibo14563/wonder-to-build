import A, { Scene } from '../../components/A';
import { site } from '../../lib/site';

export const metadata = { title: 'Support us', description: 'We don’t take donations yet. Here’s what helps today.' };

const ways = [
  ['Lend or give equipment', 'Laptops that can run the Arduino software, projectors, or complete Arduino kits. One kit serves a pair of students and is reused for every group after them.'],
  ['Give your time', 'Engineers, teachers and university students can help at a table, or talk to students about a problem worth solving.'],
  ['Open a door', 'Introduce us to a head teacher, a youth center, or a company that wants young people here to build.'],
];

export default function Support() {
  return (
    <>
      <section className="top sun"><div className="wrap"><h1>We don’t take donations yet.</h1><p className="lead">{site.status} We’ll open donations when every gift can get a proper receipt. Until then, three things help more than you’d think.</p></div></section>
      <section className="band"><div className="wrap"><ol className="ways">{ways.map(([t, d]) => <li key={t}><h2>{t}</h2><p>{d}</p></li>)}</ol><A href="/join#help" className="btn">Offer some help</A></div></section>
      <section className="band navy last"><div className="wrap cols-2 mid"><div><h2>If you left Kurdistan and built something</h2><div className="read"><p>You know the talent in the classrooms back home. An hour on a video call with a group of teenagers in Duhok, telling them how you got there, is worth a lot.</p><p><A href="/join#help" className="link">Offer to talk to a class</A></p></div></div><Scene name="help" alt="An engineer on a video call answers questions from four students" /></div></section>
    </>
  );
}
