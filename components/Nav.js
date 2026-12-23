'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import A from './A';
import Logo from './Logo';

const links = [
  ['/course', 'The course'],
  ['/programs', 'Programs'],
  ['/impact', 'Impact'],
  ['/our-story', 'Our story'],
  ['/partners', 'Partners'],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const path = (usePathname() || '').replace(/\.html$/, '');
  const on = (h) => path.endsWith(h) || path.includes(`${h}/`);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [open]);

  return (
    <header className={`nav ${open ? 'is-open' : ''}`}>
      <div className="wrap nav-row">
        <A href="/" aria-label="Wonder to Build, home"><Logo /></A>
        <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="menu" aria-label="Main">
          {links.map(([h, l]) => <A key={h} href={h} aria-current={on(h) ? 'page' : undefined}>{l}</A>)}
          <A href="/join" className="btn btn-small">Join</A>
        </nav>
      </div>
    </header>
  );
}
