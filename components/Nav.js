'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Logo from './Logo';

const links = [
  ['/course', 'The course'],
  ['/programs', 'Programs'],
  ['/impact', 'Impact'],
  ['/our-story', 'Our story'],
  ['/partners', 'Partners'],
];

export default function Nav() {
  const path = usePathname();
  // The phone menu belongs to the page it was opened on, so changing page closes it.
  const [openOn, setOpenOn] = useState(null);
  const open = openOn === path;
  const close = () => setOpenOn(null);
  const isHere = (to) => path === to || path.startsWith(`${to}/`);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpenOn(null);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`nav on-navy ${open ? 'is-open' : ''}`}>
      <div className="wrap nav-row">
        <Link href="/" onClick={close}><Logo /></Link>
        <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpenOn(open ? null : path)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="menu" aria-label="Main">
          {links.map(([to, label]) => <Link key={to} href={to} onClick={close} aria-current={isHere(to) ? 'page' : undefined}>{label}</Link>)}
          <Link href="/join" className="btn btn-small" onClick={close}>Join</Link>
        </nav>
      </div>
    </header>
  );
}
