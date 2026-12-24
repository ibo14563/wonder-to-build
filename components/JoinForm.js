'use client';
import { useEffect, useState } from 'react';
import { site } from '../lib/site';
import { visitors } from '../lib/join';

const kinds = visitors;
const open = Boolean(site.email || site.formEndpoint);

export default function JoinForm({ start = 'student' }) {
  const [kind, setKind] = useState(start);
  const [f, setF] = useState({ name: '', email: '', extra: '', message: '' });
  const [err, setErr] = useState(false);
  const [state, setState] = useState('');
  const k = kinds[kind];
  const set = (e) => setF({ ...f, [e.target.name]: e.target.value });

  // Links like /join#parent open the right form, also when you are already on this page.
  useEffect(() => {
    const show = (hash) => { const id = hash.slice(1); if (kinds[id]) { setKind(id); setState(''); } };
    const onHash = () => show(location.hash);
    const onClick = (e) => { const link = e.target.closest?.('a[href*="/join#"]'); if (link) show(link.hash); };
    onHash();
    addEventListener('hashchange', onHash);
    document.addEventListener('click', onClick);
    return () => { removeEventListener('hashchange', onHash); document.removeEventListener('click', onClick); };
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
    <div className="wrap split">
      <div className="desk">
      <h1>{k.title}</h1>
      <p className="lead">{k.lead}</p>
      <dl className="facts rows">{k.facts.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      {site.email && <p className="fine">Or write to <a href={`mailto:${site.email}`}>{site.email}</a></p>}
    </div>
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
      {k.note && <p className="note">{k.note}</p>}
      <button className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : k.send}</button>
      <p role="status" className="form-state">
        {state === 'sent' && 'Sent. We’ll write back to the email you gave.'}
        {state === 'mail' && `Your email app should now be open. Press send there, or write to ${site.email}.`}
        {state === 'failed' && 'That didn’t go through. Check your connection and try again.'}
        {state === 'closed' && 'Messages aren’t open yet, so nothing was sent. Please come back soon.'}
      </p>
    </form>
    </div>
  );
}
