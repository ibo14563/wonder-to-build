'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Lightning, Cpu, Brain, Package, ChalkboardTeacher, Tent, Trophy, MonitorPlay, ArrowRight, Hourglass, CalendarCheck, Clock, MapPin } from '@phosphor-icons/react';
import { filters, themes } from '../lib/programs';
import { mailto } from '../lib/site';

const icons = { Lightning, Cpu, Brain, Package, ChalkboardTeacher, Tent, Trophy, MonitorPlay };

function Status({ status }) {
  return status === 'booking' ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCF7E8] px-3 py-1 text-xs font-extrabold text-[#0B6B3F]">
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#16A34A]" />
      </span>
      Booking now
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF1CC] px-3 py-1 text-xs font-extrabold text-[#7A4A00]">
      <Hourglass size={13} weight="bold" aria-hidden="true" /> Coming soon
    </span>
  );
}

export function ProgramCard({ p, detailed }) {
  const t = themes[p.theme];
  const Icon = icons[p.icon];
  const cta = p.status === 'booking'
    ? mailto('Booking a Spark Workshop', 'School name:\nCity:\nNumber of students and their ages:\nA few dates that could work:\n')
    : `/?program=${p.id}#waitlist`;
  return (
    <article id={detailed ? p.id : undefined} className="clay clay-lift group flex h-full flex-col p-6 md:p-7 scroll-mt-28">
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-16 w-16 items-center justify-center rounded-[20px] transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105"
          style={{ background: t.surface, boxShadow: 'inset 3px 3px 6px rgba(255,255,255,.8), inset -3px -4px 8px rgba(11,42,36,.08)' }}>
          <Icon size={34} weight="duotone" color={t.tint} aria-hidden="true" />
        </span>
        <Status status={p.status} />
      </div>
      <h3 className="mt-5 text-xl font-extrabold text-ink">{p.name}</h3>
      <p className="mt-2 text-[.9375rem] leading-relaxed text-muted">{detailed ? p.desc : p.tagline}</p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Program details">
        <li className="chip !font-extrabold" style={{ background: t.surface, color: t.ink }}>{p.price}</li>
        <li className="chip bg-canvas"><Clock size={14} weight="bold" aria-hidden="true" />{p.duration}</li>
        <li className="chip bg-canvas"><MapPin size={14} weight="bold" aria-hidden="true" />{p.format}</li>
        <li className="chip bg-canvas">{p.ages}</li>
      </ul>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-7">
        <a href={cta} className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-1 font-extrabold text-brand hover:gap-3 transition-all">
          {p.cta} <ArrowRight size={18} weight="bold" aria-hidden="true" />
        </a>
        {!detailed && <Link href={`/programs#${p.id}`} className="min-h-[44px] inline-flex items-center text-sm font-semibold text-muted hover:text-brand">Details</Link>}
      </div>
    </article>
  );
}

export default function Catalog({ items, limit, detailed = false }) {
  const [filter, setFilter] = useState('all');
  const active = filters.find((f) => f.id === filter);
  const list = items.filter(active.test);
  const shown = limit ? list.slice(0, limit) : list;

  return (
    <div>
      <div role="group" aria-label="Filter programs" className="flex flex-wrap gap-2.5">
        {filters.map((f) => {
          const on = f.id === filter;
          const count = items.filter(f.test).length;
          return (
            <button key={f.id} type="button" aria-pressed={on} onClick={() => setFilter(f.id)}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm font-bold transition-all duration-200 active:scale-95 ${on
                ? 'bg-ink text-white shadow-[0_10px_20px_-10px_rgba(11,42,36,.7),inset_0_-3px_0_rgba(0,0,0,.25)]'
                : 'bg-white text-ink shadow-[inset_0_-3px_0_rgba(11,42,36,.07),0_8px_16px_-12px_rgba(11,42,36,.4)] hover:-translate-y-0.5'}`}>
              {f.label}
              <span className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${on ? 'bg-white/20' : 'bg-teal-50 text-brand'}`}>{count}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">{`Showing ${list.length} programs`}</p>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <li key={`${filter}-${p.id}`} className="anim-rise" style={{ animationDelay: `${i * 45}ms` }}>
            <ProgramCard p={p} detailed={detailed} />
          </li>
        ))}
      </ul>
      {limit && list.length > limit && (
        <div className="mt-10 text-center">
          <Link href="/programs" className="btn-secondary">See all {list.length} programs <ArrowRight size={18} weight="bold" aria-hidden="true" /></Link>
        </div>
      )}
    </div>
  );
}
