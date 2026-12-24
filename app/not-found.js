import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="on-navy lost">
      <div className="wrap"><h1>This wire goes nowhere.</h1><p className="lead">The page has moved, or it was never plugged in.</p><Link href="/" className="btn">Back to the start</Link></div>
    </section>
  );
}
