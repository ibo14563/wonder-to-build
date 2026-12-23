import A from './A';
import { Mark } from './Logo';
import { site } from '../lib/site';

const cols = [
  ['Learn', [['/course', 'The 10-week course'], ['/programs', 'All programs'], ['/course#kit', 'What’s in the kit']]],
  ['About', [['/our-story', 'Our story'], ['/impact', 'Impact'], ['/blog', 'Blog']]],
  ['Take part', [['/join', 'Join a course'], ['/join#parent', 'For parents'], ['/join#school', 'Bring us to your school'], ['/partners', 'Partner with us'], ['/join#help', 'Volunteer'], ['/contact', 'Contact']]],
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-say">
            <Mark size={72} />
            <p>If you can’t explain it, you didn’t build it.</p>
          </div>
          {cols.map(([t, ls]) => (
            <nav key={t} aria-label={t}>
              <h2>{t}</h2>
              <ul>{ls.map(([h, l]) => <li key={l}><A href={h}>{l}</A></li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="footer-end">
          <p>{site.status}</p>
          <p>Find us at {site.place}.</p>
          <p>© {new Date().getFullYear()} Wonder to Build</p>
        </div>
      </div>
    </footer>
  );
}
