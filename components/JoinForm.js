'use client';
import { useEffect, useState } from 'react';
import { site } from '../lib/site';

const kinds = {
  student: { tab: 'I want to join', ask: 'What would you like to build? It’s fine if you don’t know yet.', extra: 'Your age and grade' },
  school: { tab: 'I’m from a school', ask: 'Tell us about your school', extra: 'School name and city' },
  help: { tab: 'I want to help', ask: 'How would you like to help?', extra: 'What you do, and where you’re based' },
  other: { tab: 'Something else', ask: 'What’s on your mind?', extra: 'Organization (optional)' },
};
const open = Boolean(site.email || site.formEndpoint);

export default function JoinForm({ start = 'student' }) {
  const [kind, setKind] = useState(start);
  const [f, setF] = useState({ name: '', email: '', extra: '', message: '' });
  const [err, setErr] = useState(false);
  const [state, setState] = useState('');
  const k = kinds[kind];
  const set = (e) => setF({ ...f, [e.target.name]: e.target.value });

  useEffect(() => {
    const read = () => { const h = location.hash.slice(1); if (kinds[h]) setKind(h); };
    read();
    addEventListener('hashchange', read);
    return () => removeEventListener('hashchange', read);
  }, []);

  const send = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) { setErr(true); document.getElementById('f-email').focus(); return; }
    setErr(false);
    if (!open) { setState('closed'); return; }
    if (site.formEndpoint) {
      setState('sending');
      try {
        const r = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ kind: k.tab, ...f }) });
        setState(r.ok ? 'sent' : 'failed');
      } catch { setState('failed'); }
      return;
    }
    const body = `${f.message}\n\n${f.name}\n${f.email}\n${f.extra}`;
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(`${k.tab}: ${f.name || 'Wonder to Build'}`)}&body=${encodeURIComponent(body)}`;
    setState('mail');
  };

  return (
    <form className="form" onSubmit={send} noValidate>
      <fieldset>
        <legend>Who’s writing?</legend>
        <div className="picks">
          {Object.entries(kinds).map(([id, x]) => (
            <label key={id}><input type="radio" name="kind" value={id} checked={kind === id} onChange={() => { setKind(id); setState(''); }} /><span>{x.tab}</span></label>
          ))}
        </div>
      </fieldset>
      <div className="two">
        <p><label htmlFor="f-name">Your name</label><input id="f-name" name="name" autoComplete="name" value={f.name} onChange={set} /></p>
        <p><label htmlFor="f-email">Email</label><input id="f-email" name="email" type="email" autoComplete="email" required value={f.email} onChange={set} aria-invalid={err} aria-describedby={err ? 'f-err' : undefined} />
          {err && <span id="f-err" className="err" role="alert">Enter an email like name@example.com so we can write back.</span>}</p>
      </div>
      <p><label htmlFor="f-extra">{k.extra}</label><input id="f-extra" name="extra" value={f.extra} onChange={set} /></p>
      <p><label htmlFor="f-msg">{k.ask}</label><textarea id="f-msg" name="message" rows={5} value={f.message} onChange={set} /></p>
      {kind === 'student' && <p className="note">If you’re under 18, ask a parent or guardian before you send this.</p>}
      <button className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send'}</button>
      <p role="status" className="form-state">
        {state === 'sent' && 'Sent. We’ll write back to the email you gave.'}
        {state === 'mail' && `Your email app should now be open. Press send there, or write to ${site.email}.`}
        {state === 'failed' && 'That didn’t go through. Check your connection and try again.'}
        {state === 'closed' && 'Messages aren’t open yet, so nothing was sent. Please come back soon.'}
      </p>
    </form>
  );
}
