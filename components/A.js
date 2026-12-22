import Link from 'next/link';

const preview = process.env.NEXT_PUBLIC_PREVIEW === '1';

// Internal link. In a preview build it becomes a plain relative link to the exported file.
export function href(to) {
  if (!preview || !to.startsWith('/')) return to;
  const [path, hash] = to.split('#');
  return `./${path === '/' ? 'index' : path.slice(1)}.html${hash ? `#${hash}` : ''}`;
}
export const img = (name) => `${preview ? './' : '/'}images/${name}`;

// One of the illustrated scenes.
export function Scene({ name, alt = '', className = '' }) {
  const f = (w) => img(`scenes/${name}-${w}.webp`);
  return <img className={`scene ${className}`} src={f(560)} srcSet={`${f(560)} 560w, ${f(1120)} 1120w`} sizes="(max-width: 859px) 90vw, 560px" alt={alt} width="1536" height="1120" loading="lazy" />;
}

export default function A({ href: to, children, ...rest }) {
  if (preview || !to.startsWith('/')) return <a href={href(to)} {...rest}>{children}</a>;
  return <Link href={to} {...rest}>{children}</Link>;
}
