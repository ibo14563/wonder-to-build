'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { List, X, ArrowRight } from '@phosphor-icons/react';
import Logo from './Logo';

const links = [
  { href: '/programs', label: 'Programs' },
  { href: '/impact', label: 'Impact' },
  { href: '/our-story', label: 'Our Story' },
  { href: '/get-involved', label: 'Get Involved' },
  { href: '/blog', label: 'Blog' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  const isActive = (href) => pathname === href || pathname.startsWith(href + '/');

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 md:px-5">
      <div className={`mx-auto max-w-6xl rounded-[22px] transition-all duration-300 ${scrolled || open ? 'bg-white/95 shadow-[0_18px_40px_-22px_rgba(11,42,36,.35),inset_0_-2px_0_rgba(11,42,36,.05)]' : 'bg-white/70'}`}>
        <div className="flex h-16 items-center justify-between pl-4 pr-2.5">
          <Link href="/" aria-label="Wonder to Build, home"><Logo size={38} /></Link>

          <nav aria-label="Main" className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? 'page' : undefined}
                className={`rounded-full px-4 py-2.5 text-[.9375rem] font-semibold transition-colors ${isActive(l.href) ? 'bg-teal-50 text-brand' : 'text-ink/80 hover:bg-teal-50/70 hover:text-brand'}`}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/#waitlist" className="btn-primary !min-h-[44px] !px-5 !text-[.9rem] hidden sm:inline-flex">
              Join the waitlist <ArrowRight size={16} weight="bold" aria-hidden="true" />
            </Link>
            <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav"
              className="lg:hidden inline-flex h-11 items-center gap-2 rounded-full px-4 font-bold text-ink hover:bg-teal-50 transition-colors">
              {open ? <X size={20} weight="bold" aria-hidden="true" /> : <List size={20} weight="bold" aria-hidden="true" />}
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Main" className="lg:hidden px-3 pb-4 anim-rise">
            <ul className="grid gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} aria-current={isActive(l.href) ? 'page' : undefined}
                    className={`block rounded-2xl px-4 py-3.5 text-lg font-bold ${isActive(l.href) ? 'bg-teal-50 text-brand' : 'text-ink hover:bg-teal-50/70'}`}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/#waitlist" className="btn-primary w-full mt-3">Join the waitlist</Link>
          </nav>
        )}
      </div>
    </header>
  );
}
