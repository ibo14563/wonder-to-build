'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle, PaperPlaneTilt, WarningCircle } from '@phosphor-icons/react';
import { site } from '../lib/site';

const options = [
  ['makercore', 'MakerCore Course'], ['fellowship', 'Innovation Fellowship'], ['kit', 'Maker Kits'],
  ['educator', 'Educator Certification'], ['bootcamp', 'Summer Bootcamp'], ['challenge', 'Innovation Challenge'],
  ['youtube', 'Future Frontiers'], ['spark', 'A Spark Workshop for my school'], ['news', 'News and updates'],
];

export default function WaitlistForm() {
  const params = useSearchParams();
  const [picked, setPicked] = useState(() => new Set(['makercore']));
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('Student');
  const [touched, setTouched] = useState(false);
  const [state, setState] = useState('idle');

  useEffect(() => {
    const p = params.get('program');
    if (p && options.some(([id]) => id === p)) setPicked(new Set([p]));
  }, [params]);

  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const showErr = touched && !valid;
  const toggle = (id) => { const n = new Set(picked); n.has(id) ? n.delete(id) : n.add(id); setPicked(n); };

  const submit = async (e) => {
    e.preventDefault();
    setTouched(true);
    if (!valid) { document.getElementById('wl-email')?.focus(); return; }
    const interests = options.filter(([id]) => picked.has(id)).map(([, l]) => l);
    setState('sending');
    if (site.formEndpoint) {
      try {
        const r = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name, email, role, interests }) });
        setState(r.ok ? 'done' : 'error');
      } catch { setState('error'); }
      return;
    }
    const body = `Name: ${name}\nEmail: ${email}\nI am: ${role}\nInterested in: ${interests.join(', ') || 'Updates'}\n`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Waitlist: ' + (interests[0] || 'Updates'))}&body=${encodeURIComponent(body)}`;
    setTimeout(() => setState('done'), 600);
  };

  if (state === 'done') {
    return (
      <div className="anim-pop rounded-3xl bg-white p-8 text-center text-ink" role="status">
        <CheckCircle size={56} weight="duotone" color="#1D9E75" className="mx-auto" aria-hidden="true" />
        <p className="mt-3 text-2xl font-extrabold">You’re on the list.</p>
        <p className="mt-2 text-muted">{site.formEndpoint ? 'We’ll write when your program opens.' : 'Send the email that just opened and we’ll write when your program opens.'}</p>
        <button type="button" onClick={() => setState('idle')} className="mt-5 min-h-[44px] font-bold text-brand underline underline-offset-4">Add another interest</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-3xl bg-white p-6 sm:p-8 text-ink shadow-[inset_0_-4px_0_rgba(11,42,36,.06)]">
      <fieldset>
        <legend className="font-extrabold">What are you interested in?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {options.map(([id, label]) => (
            <label key={id} className={`inline-flex min-h-[40px] items-center rounded-full px-3.5 text-sm font-bold transition-all active:scale-95 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-[#FFB020] ${picked.has(id) ? 'bg-brand text-white shadow-[inset_0_-3px_0_rgba(0,0,0,.2)]' : 'bg-canvas text-ink hover:bg-teal-50'}`}>
              <input type="checkbox" className="sr-only" checked={picked.has(id)} onChange={() => toggle(id)} />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="wl-name" className="text-sm font-bold">Name <span className="font-normal text-muted">(optional)</span></label>
          <input id="wl-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5 w-full rounded-2xl bg-canvas px-4 py-3 min-h-[48px] outline-none focus:ring-4 focus:ring-teal-200" />
        </div>
        <div>
          <label htmlFor="wl-role" className="text-sm font-bold">I am a</label>
          <select id="wl-role" value={role} onChange={(e) => setRole(e.target.value)} className="mt-1.5 w-full rounded-2xl bg-canvas px-4 py-3 min-h-[48px] outline-none focus:ring-4 focus:ring-teal-200">
            {['Student', 'Parent', 'Teacher', 'School leader', 'Supporter'].map((r) => <option key={r}>{r}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="wl-email" className="text-sm font-bold">Email <span aria-hidden="true" className="text-coral">*</span></label>
          <input id="wl-email" type="email" required autoComplete="email" inputMode="email" value={email}
            onChange={(e) => setEmail(e.target.value)} onBlur={() => setTouched(true)}
            aria-invalid={showErr} aria-describedby={showErr ? 'wl-email-err' : undefined}
            className={`mt-1.5 w-full rounded-2xl bg-canvas px-4 py-3 min-h-[48px] outline-none focus:ring-4 ${showErr ? 'ring-2 ring-[#DC2626] focus:ring-[#FCA5A5]' : 'focus:ring-teal-200'}`} />
          {showErr && <p id="wl-email-err" role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-[#B91C1C]"><WarningCircle size={16} weight="bold" aria-hidden="true" />Enter an email like name@example.com so we can reach you.</p>}
        </div>
      </div>
      <button type="submit" disabled={state === 'sending'} className="btn-primary mt-6 w-full sm:w-auto disabled:opacity-60">
        <PaperPlaneTilt size={18} weight="bold" aria-hidden="true" /> {state === 'sending' ? 'Joining…' : 'Join the waitlist'}
      </button>
      {state === 'error' && <p role="alert" className="mt-3 text-sm font-semibold text-[#B91C1C]">That didn’t go through. Please try again, or email us directly.</p>}
      <p className="mt-4 text-xs text-muted">One email when your program opens, and the occasional update. No spam.</p>
    </form>
  );
}
