import JoinForm from '../../components/JoinForm';
import { site } from '../../lib/site';

export const metadata = { title: 'Contact', description: 'Write to Wonder to Build.' };

export default function Contact() {
  return (
    <section className="join">
      <div className="wrap split">
        <div>
          <h1>Write to us.</h1>
          <p className="lead">Parents, press, partners, or just curious: we read everything.</p>
          <dl className="facts">
            {site.email && <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>}
            <div><dt>Our office</dt><dd>{site.place}</dd></div>
          </dl>
        </div>
        <JoinForm start="other" />
      </div>
    </section>
  );
}
