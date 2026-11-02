import Link from 'next/link';
import Logo from './Logo';
import { site } from '../lib/site';

const cols = [
  { title: 'Programs', links: [['/programs#spark', 'Spark Workshop'], ['/programs#makercore', 'MakerCore Course'], ['/programs#fellowship', 'Innovation Fellowship'], ['/kit-shop', 'Maker Kit'], ['/programs#educator', 'Educator Certification'], ['/programs#bootcamp', 'Summer Bootcamp']] },
  { title: 'Organization', links: [['/our-story', 'Our Story'], ['/impact', 'Impact'], ['/blog', 'Blog'], ['/contact', 'Contact']] },
  { title: 'Get involved', links: [['/#waitlist', 'Join the waitlist'], ['/get-involved', 'Partner with us'], ['/get-involved', 'Become a mentor'], ['/donate', 'Donate'], ['/kit-shop', 'Kit Shop']] },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#063B31] text-white mt-8">
      <div className="blobs" aria-hidden="true">
        <span style={{ width: 420, height: 420, background: '#1D9E75', top: -160, right: -80 }} />
        <span style={{ width: 360, height: 360, background: '#7C5CFF', bottom: -220, left: -120, opacity: .3 }} />
      </div>
      <div className="relative mx-auto max-w-6xl px-6 pt-16 pb-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-[.9375rem] leading-relaxed text-teal-100/90">
              Equipping students with the tools, mindset and creative confidence to build genuine innovations. From Kurdistan to the world.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold text-teal-100">
              <span className="h-2 w-2 rounded-full bg-[#FFB020]" aria-hidden="true" /> {site.statusShort}
            </p>
          </div>
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="text-xs font-extrabold uppercase tracking-[.12em] text-teal-200">{c.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {c.links.map(([href, label]) => (
                  <li key={label}><Link href={href} className="text-[.9375rem] text-white/80 hover:text-white transition-colors">{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-teal-100/80 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} Wonder to Build. {site.statusLong}</p>
          <p>Made in Duhok, Kurdistan Region of Iraq.</p>
        </div>
      </div>
    </footer>
  );
}
