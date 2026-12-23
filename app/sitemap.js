import { getAllPosts } from '../lib/blog';

const base = 'https://wonder-to-build-site.vercel.app';

export default function sitemap() {
  const pages = ['', '/course', '/programs', '/impact', '/our-story', '/partners', '/join', '/contact', '/blog'].map((p) => ({ url: base + p }));
  return [...pages, ...getAllPosts().map((p) => ({ url: `${base}/blog/${p.slug}` }))];
}
