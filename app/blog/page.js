import A, { Scene } from '../../components/A';
import { getAllPosts } from '../../lib/blog';

export const metadata = { title: 'Blog' };
const pics = { 'welcome-to-wonder-to-build': 'start', 'what-we-mean-by-genuine-innovation': 'ten' };
const date = (d) => new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export default function Blog() {
  return (
    <>
      <section className="top soft"><div className="wrap"><h1>Notes from the bench</h1></div></section>
      <section className="band last"><ul className="wrap posts">
        {getAllPosts().map((p) => <li key={p.slug}><A href={`/blog/${p.slug}`}><div><h2>{p.title}</h2><p>{p.excerpt}</p><small>{p.author}, {date(p.date)}</small></div>{pics[p.slug] && <Scene name={pics[p.slug]} />}</A></li>)}
      </ul></section>
    </>
  );
}
