import Link from 'next/link';
import Photo from '../../components/Photo';
import { shape } from '../../lib/course';
import { cohort } from '../../lib/site';

export const metadata = { title: 'Programs', description: 'A one-day workshop, a one-week camp and a ten-week course, all from the same curriculum.' };

// `hours` sets the length of the bar, so the three are drawn to scale.
const sizes = [
  {
    name: 'Spark Workshop', when: 'One day, about 3.5 hours', hours: 3.5, to: '/join#school', go: 'Ask for a workshop',
    say: 'Students make their first circuit and write their first code in a simulator.',
    facts: [['For', 'Schools'], ['Where', 'At your school'], ['You need', 'A room with a projector and internet, and a laptop or tablet for each pair'], ['Price', 'Free']],
  },
  {
    name: 'Maker Camp', when: 'One week, 10 hours', hours: 10, to: '/join#school', go: 'Host a camp',
    say: 'A traffic light, a night light and a parking sensor, then a small project to show on the last day.',
    facts: [['For', 'Summer programs and youth centers'], ['Where', 'At your place, two hours a day for five days'], ['You need', 'Tables, power and a projector'], ['Price', 'Ask us']],
  },
  {
    name: 'The full course', when: `Ten weeks, ${shape.hours} hours`, hours: shape.hours, to: '/join', go: `Join the ${cohort.start.split(' ')[0]} course`,
    say: 'Everything: circuits, sensors and movement, then an invention of your own for a real person.',
    facts: [['For', `Students aged ${cohort.ages}`], ['Where', `${cohort.place}, from ${cohort.start}`], ['You need', 'No experience, and no parts to buy'], ['Price', 'To be confirmed']],
  },
];

export default function Programs() {
  return (
    <>
      <section className="top">
        <div className="wrap"><h1>One curriculum, three sizes.</h1><p className="lead">Try electronics for a day, a week or ten weeks. You start with a circuit we show you. Stay longer and you design your own.</p></div>
      </section>

      <section className="section tight">
        <div className="wrap sizes">
          {sizes.map((s) => (
            <article key={s.name}>
              <p className="hours"><i style={{ width: `${(s.hours / shape.hours) * 100}%` }} />{s.when}</p>
              <h2>{s.name}</h2>
              <p>{s.say}</p>
              <dl className="facts rows">{s.facts.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
              <Link href={s.to} className={s.to === '/join' ? 'btn' : 'btn btn-line'}>{s.go}</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section mist">
        <div className="wrap halves wide-photo">
          <Photo name="students-tablets" alt="Students in a computer room, one of them reading from a tablet" caption="Students at our pilot workshop in Duhok." />
          <div>
            <h2>What comes later</h2>
            <p className="lead">Once the course is running well, we want to train teachers to run it themselves, hold a yearly invention challenge, and make free videos in Kurdish and English. None of that is open yet.</p>
            <div className="acts"><Link href="/course" className="link">See what’s in the course today</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
