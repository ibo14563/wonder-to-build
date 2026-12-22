import A from '../../../components/A';
import { getPostBySlug, getAllSlugs } from '../../../lib/blog';

export const dynamicParams = false;
export async function generateStaticParams() { return getAllSlugs().map((slug) => ({ slug })); }
export async function generateMetadata({ params }) { const p = await getPostBySlug(params.slug); return { title: p.title, description: p.excerpt }; }

export default async function Post({ params }) {
  const p = await getPostBySlug(params.slug);
  const day = new Date(p.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
  return (
    <article>
      <header className="top soft"><div className="wrap"><h1>{p.title}</h1><p className="lead">{p.author}, {day}</p></div></header>
      <div className="wrap prose" dangerouslySetInnerHTML={{ __html: p.contentHtml }} />
      <p className="wrap prose-end"><A href="/blog" className="link">All posts</A></p>
    </article>
  );
}
