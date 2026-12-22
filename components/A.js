import Link from 'next/link';

const preview = process.env.NEXT_PUBLIC_PREVIEW === '1';

// Internal link. In a preview build it becomes a plain relative link to the exported file.
export function href(to) {
  if (!preview || !to.startsWith('/')) return to;
  const [path, hash] = to.split('#');
  return `./${path === '/' ? 'index' : path.slice(1)}.html${hash ? `#${hash}` : ''}`;
}
export const img = (name) => `${preview ? './' : '/'}images/${name}`;

export default function A({ href: to, children, ...rest }) {
  if (preview || !to.startsWith('/')) return <a href={href(to)} {...rest}>{children}</a>;
  return <Link href={to} {...rest}>{children}</Link>;
}
