import Link from 'next/link';
import { getAllPosts, longDate } from '../../lib/blog';

export const metadata = { title: 'Blog', description: 'Notes from Wonder to Build on teaching, building and original work.' };

export default function Blog() {
  return (
    <>
      <section className="top"><div className="wrap"><h1>Notes from the bench</h1></div></section>
      <section className="section tight">
        <div className="wrap">
          <ul className="rows posts">
            {getAllPosts().map((p) => <li key={p.slug}><Link href={`/blog/${p.slug}`}><h2>{p.title}</h2><div><p>{p.excerpt}</p><small>{p.author}, {longDate(p.date)}</small></div></Link></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
