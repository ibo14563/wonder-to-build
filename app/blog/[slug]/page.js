import Link from 'next/link';
import { getAllSlugs, getPostBySlug, longDate } from '../../../lib/blog';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  return { title: post.title, description: post.excerpt };
}

export default async function Post({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  return (
    <article>
      <header className="top"><div className="wrap"><h1>{post.title}</h1><p className="lead">{post.author}, {longDate(post.date)}</p></div></header>
      <div className="wrap prose" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
      <p className="wrap prose-end"><Link href="/blog" className="link">All posts</Link></p>
    </article>
  );
}
