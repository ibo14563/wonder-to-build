import { Suspense } from 'react';
import Link from 'next/link';
import {
  ArrowRight, Hourglass, MapPin, HandHeart, Lightning, Check, Quotes, Wrench, Trophy, CheckCircle,
  GlobeHemisphereEast, DoorOpen, BookOpenText, Hammer, SealCheck, Certificate, Sparkle,
} from '@phosphor-icons/react/dist/ssr';
import PilotStats from '../components/PilotStats';
import Catalog from '../components/Catalog';
import PassportDemo from '../components/PassportDemo';
import WaitlistForm from '../components/WaitlistForm';
import { programs } from '../lib/programs';
import { mailto, site } from '../lib/site';
import { testimonials } from '../lib/testimonials';

const journey = [
  { n: 1, title: 'Spark', desc: 'Attend a free workshop. Build your first circuit in simulation. Get your Maker Passport.', Icon: Lightning, surface: '#FFF3D6', tint: '#F59E0B' },
  { n: 2, title: 'Build', desc: 'Enroll in MakerCore or the Fellowship. Create real projects. Document everything.', Icon: Wrench, surface: '#DDF5EC', tint: '#10A37F' },
  { n: 3, title: 'Prove', desc: 'Earn Credly badges. Publish your GitHub portfolio. Show the world it’s yours.', Icon: Trophy, surface: '#ECE8FF', tint: '#7C5CFF' },
];

const change = [
  { title: 'Access', desc: 'Free simulation tools remove barriers', Icon: DoorOpen, surface: '#FFF3D6', tint: '#F59E0B' },
  { title: 'Literacy', desc: 'IP, attribution and AI ethics training', Icon: BookOpenText, surface: '#DDF5EC', tint: '#10A37F' },
  { title: 'Practice', desc: 'Guided, then independent, project builds', Icon: Hammer, surface: '#ECE8FF', tint: '#7C5CFF' },
  { title: 'Proof', desc: 'GitHub portfolios and Credly credentials', Icon: SealCheck, surface: '#FFE6DF', tint: '#FF6B57' },
  { title: 'Impact', desc: 'Original SDG innovations, verified and shared', Icon: GlobeHemisphereEast, surface: '#FFE4F1', tint: '#EC4899' },
];

const sdgs = [
  { num: '4', label: 'Quality education', color: '#C5192D' },
  { num: '9', label: 'Industry & innovation', color: '#FD6925' },
  { num: '10', label: 'Reduced inequalities', color: '#DD1367' },
  { num: '17', label: 'Partnerships', color: '#19486A' },
];

const winners = [
  { src: '/images/award-kit-boy.jpg', place: '1st place', alt: 'A student receives his Arduino starter kit for first place in the quiz', tint: '#F59E0B' },
  { src: '/images/award-kit-girl.jpg', place: '2nd place', alt: 'A student receives her Arduino starter kit for second place in the quiz', tint: '#7C5CFF' },
  { src: '/images/award-certificate.jpg', place: '3rd place', alt: 'A student holds his certificate and starter kit for third place', tint: '#FF6B57' },
];

export default function Home() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative -mt-[76px] overflow-hidden pt-[76px]">
        <div className="blobs" aria-hidden="true">
          <span style={{ width: 520, height: 520, background: '#9FE1CB', top: -120, left: -160 }} />
          <span style={{ width: 460, height: 460, background: '#D9CFFF', top: 40, right: -140 }} />
          <span style={{ width: 380, height: 380, background: '#FFE2A6', bottom: -120, left: '38%' }} />
        </div>
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 pb-24 pt-10 md:pt-16 lg:grid-cols-[1.2fr_1fr]">
          <div className="anim-rise">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[.08em] text-brand shadow-[inset_0_-2px_0_rgba(11,42,36,.06),0_8px_18px_-10px_rgba(11,42,36,.35)]">
              <Hourglass size={15} weight="bold" color="#F59E0B" aria-hidden="true" /> {site.statusShort}
            </span>
            <h1 className="mt-6 text-[2.5rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.55rem]">
              Don’t just learn technology. <span className="text-brand">Build something the world has{' '}
                <span className="relative inline-block whitespace-nowrap">never seen.
                  <svg className="absolute -bottom-2 left-0 w-full" height="14" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M3 9c30-6 60-7 95-3s70 4 99-3" fill="none" stroke="#FFB020" strokeWidth="6" strokeLinecap="round" />
                  </svg>
                </span>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Hands-on engineering programs that teach students to create genuine innovations, not copy existing ones. From Kurdistan to the world.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/programs" className="btn-primary">Explore programs <ArrowRight size={18} weight="bold" aria-hidden="true" /></Link>
              <a href={mailto('Booking a Spark Workshop', 'School name:\nCity:\nNumber of students and their ages:\nA few dates that could work:\n')} className="btn-secondary">Book a free workshop</a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-ink/80">
              {['Free for schools', 'No hardware needed to start', 'Built in Duhok'].map((t) => (
                <li key={t} className="flex items-center gap-2"><CheckCircle size={20} weight="fill" color="#1D9E75" aria-hidden="true" />{t}</li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-[540px] anim-rise" style={{ animationDelay: '.12s' }}>
            <div className="clay-photo aspect-[5/5.4] rotate-[1.5deg]">
              <img src="/images/hero-teaching.jpg" alt="Ibrahim teaching students about a robotic arm in a Kurdistan classroom" width="1024" height="768" fetchPriority="high" className="h-full w-full object-cover object-[62%_50%]" />
            </div>
            <div className="float-a absolute -left-3 bottom-8 sm:-left-8 clay flex items-center gap-3 !rounded-2xl px-4 py-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50"><MapPin size={22} weight="duotone" color="#0F6E56" aria-hidden="true" /></span>
              <span><span className="block text-sm font-extrabold text-ink">Pilot workshop</span><span className="block text-xs font-semibold text-muted">DBIS, Duhok</span></span>
            </div>
            <div className="float-b absolute -right-2 top-8 sm:-right-6 clay flex items-center gap-3 !rounded-2xl px-4 py-3">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#FFB020] shadow-[inset_0_-3px_0_rgba(0,0,0,.15)]">
                <Lightning size={22} weight="fill" color="#fff" aria-hidden="true" />
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white shadow"><Check size={12} weight="bold" color="#8A4B00" aria-hidden="true" /></span>
              </span>
              <span><span className="block text-sm font-extrabold text-ink">Spark stamp</span><span className="block text-xs font-semibold text-muted">Maker Passport</span></span>
            </div>
            <div className="float-c absolute -right-1 bottom-[-18px] sm:right-10 clay flex items-center gap-2.5 !rounded-2xl px-4 py-2.5">
              <HandHeart size={22} weight="duotone" color="#7C5CFF" aria-hidden="true" />
              <span className="text-sm font-extrabold text-ink">14 volunteers</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── PILOT STATS ── */}
      <section className="relative z-10 mx-auto -mt-6 max-w-6xl px-6" aria-labelledby="stats-h">
        <h2 id="stats-h" className="section-eyebrow justify-center">Pilot workshop — DBIS, Duhok</h2>
        <PilotStats />
      </section>

      {/* ── THE PROBLEM ── */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2" data-reveal>
          <div>
            <div className="section-eyebrow">The challenge</div>
            <h2 className="section-title">The problem we solve</h2>
            <p className="text-lg font-semibold text-ink/90">In many communities, copying is celebrated as creation. We’re changing that.</p>
            <div className="mt-5 space-y-4 leading-relaxed text-muted">
              <p>In many regions, digital literacy gaps let copied work pass as innovation. A student who resets a Facebook password gets called a “hacker.” Someone who reproduces an Arduino tutorial gets called an inventor. And AI makes it easier than ever to generate projects you don’t understand.</p>
              <p>Wonder to Build addresses the root cause. We don’t just teach students to code or wire circuits; we teach them what it means to truly create, with the tools, the ethics, the documentation habits and the mindset to build something genuinely theirs.</p>
            </div>
          </div>
          <figure className="clay-tinted relative overflow-hidden bg-gradient-to-br from-[#DDF5EC] to-[#C9EEDF] p-8 md:p-10">
            <Quotes size={56} weight="fill" color="#1D9E75" className="opacity-80" aria-hidden="true" />
            <blockquote className="mt-3 text-2xl font-extrabold leading-snug text-teal-800 md:text-[1.75rem]">
              Someone who can reset a Facebook password is a ‘hacker.’
            </blockquote>
            <figcaption className="mt-4 font-semibold text-brand">The joke is real. The gap is serious. We fix the root cause.</figcaption>
            <Sparkle size={90} weight="fill" color="#FFB020" className="absolute -bottom-6 -right-4 opacity-25" aria-hidden="true" />
          </figure>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-3" data-reveal>
          {[
            ['/images/students-robot.jpg', 'Students crowd around Ibrahim as he demonstrates a robot car', '-rotate-2'],
            ['/images/founder-lab.jpg', 'Ibrahim working on electronics in his lab', 'rotate-1'],
            ['/images/students-workshop.jpg', 'Students gather around a robotic arm during the workshop', '-rotate-1 hidden md:block'],
          ].map(([src, alt, r]) => (
            <div key={src} className={`clay-photo h-44 md:h-56 transition-transform duration-500 hover:rotate-0 hover:scale-[1.02] ${r}`}>
              <img src={src} alt={alt} loading="lazy" width="1024" height="768" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* ── COURSE CATALOG ── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-teal-50/80 to-canvas py-24">
        <div className="blobs" aria-hidden="true"><span style={{ width: 420, height: 420, background: '#FFE2A6', top: -160, right: '8%', opacity: .45 }} /></div>
        <div className="relative mx-auto max-w-6xl px-6">
          <div data-reveal>
            <div className="section-eyebrow">Programs</div>
            <h2 className="section-title">Find your starting point</h2>
            <p className="section-sub !mb-8">Every program starts with free simulation, so no hardware is required. Filter by what fits you.</p>
          </div>
          <Catalog items={programs} limit={6} />
        </div>
      </section>

      {/* ── PROGRESS DEMO ── */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div data-reveal>
            <div className="section-eyebrow">Progress tracking</div>
            <h2 className="section-title">Watch your skills stack up</h2>
            <p className="text-lg leading-relaxed text-muted">Every student carries a Maker Passport: four stamps, each earned with public proof, not just attendance.</p>
            <ul className="mt-7 space-y-4">
              {[
                [Lightning, '#F59E0B', 'Milestones you can see', 'Every circuit, repository and review counts toward the next stamp.'],
                [Certificate, '#10A37F', 'Stamps backed by real work', 'Each level links to dated work on GitHub and a badge anyone can verify.'],
                [Trophy, '#7C5CFF', 'A portfolio that travels', 'Proof a student can show a university, an employer or a competition.'],
              ].map(([I, c, t, d]) => (
                <li key={t} className="flex gap-4">
                  <span className="clay flex h-12 w-12 shrink-0 items-center justify-center !rounded-2xl"><I size={24} weight="duotone" color={c} aria-hidden="true" /></span>
                  <span><span className="block font-extrabold">{t}</span><span className="block text-muted">{d}</span></span>
                </li>
              ))}
            </ul>
            <p className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#FFF1CC] px-4 py-2 text-sm font-bold text-[#7A4A00]">
              <Sparkle size={16} weight="fill" aria-hidden="true" /> Interactive demo. Tick the milestones to try it.
            </p>
          </div>
          <div data-reveal><PassportDemo /></div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="relative overflow-hidden bg-white py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center" data-reveal>
            <div className="section-eyebrow justify-center">The journey</div>
            <h2 className="section-title">How it works</h2>
            <p className="section-sub mx-auto">Three stages, one principle: start by learning, progress to building, finish by proving your work is original.</p>
          </div>
          <ol className="relative grid gap-6 md:grid-cols-3" data-reveal>
            {journey.map((s) => (
              <li key={s.n} className="clay clay-lift relative p-7 text-center">
                <span className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-[26px]" style={{ background: s.surface, boxShadow: 'inset 3px 3px 7px rgba(255,255,255,.85), inset -4px -5px 10px rgba(11,42,36,.08)' }}>
                  <s.Icon size={40} weight="duotone" color={s.tint} aria-hidden="true" />
                  <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-ink text-sm font-extrabold text-white">{s.n}</span>
                </span>
                <h3 className="mt-5 text-xl font-extrabold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── STUDENTS ── */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid items-end gap-6 md:grid-cols-[1.2fr_1fr]" data-reveal>
          <div>
            <div className="section-eyebrow">From the pilot</div>
            <h2 className="section-title">Real students. Real firsts.</h2>
          </div>
          <p className="text-lg leading-relaxed text-muted md:pb-3">Every student at our first workshop earned a certificate from the American University of Kurdistan. The top three in the closing quiz took home an Arduino starter kit.</p>
        </div>

        {testimonials.length > 0 && (
          <ul className="mt-12 grid gap-6 md:grid-cols-3" data-reveal>
            {testimonials.map((q) => (
              <li key={q.name} className="clay p-7">
                <Quotes size={36} weight="fill" color="#1D9E75" aria-hidden="true" />
                <blockquote className="mt-3 text-lg font-semibold leading-relaxed">{q.quote}</blockquote>
                <p className="mt-5 font-extrabold">{q.name}<span className="block text-sm font-semibold text-muted">{q.role}</span></p>
              </li>
            ))}
          </ul>
        )}

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
          {winners.map((w) => (
            <li key={w.src} className="clay clay-lift overflow-hidden !p-0">
              <div className="relative aspect-[4/4.4] overflow-hidden">
                <img src={w.src} alt={w.alt} loading="lazy" width="1024" height="768" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-extrabold shadow" style={{ color: w.tint }}>
                  <Trophy size={16} weight="fill" aria-hidden="true" /> {w.place}
                </span>
              </div>
              <p className="p-5 font-semibold text-ink/90">Won an Arduino starter kit in the closing quiz.</p>
            </li>
          ))}
          <li className="clay-tinted flex flex-col justify-between bg-gradient-to-br from-[#7C5CFF] to-[#5B3FD6] p-7 text-white">
            <div>
              <Quotes size={40} weight="fill" color="#FFD37A" aria-hidden="true" />
              <p className="mt-4 text-xl font-extrabold leading-snug">Were you at the DBIS workshop?</p>
              <p className="mt-2 text-white/85">Tell us what you built. With your permission, your words could inspire the next student here.</p>
            </div>
            <a href={mailto('My Spark Workshop story')} className="btn-light mt-6 !text-[#5B3FD6]">Share your story</a>
          </li>
        </ul>
      </section>

      {/* ── THEORY OF CHANGE ── */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div data-reveal>
            <div className="section-eyebrow">Theory of change</div>
            <h2 className="section-title">From curiosity to verified creation</h2>
            <p className="section-sub">Five stages that turn a curious student into a documented, credentialed innovator.</p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5" data-reveal>
            {change.map((s, i) => (
              <li key={s.title} className="clay-tinted clay-lift p-6" style={{ background: s.surface }}>
                <div className="flex items-center justify-between">
                  <s.Icon size={34} weight="duotone" color={s.tint} aria-hidden="true" />
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-sm font-extrabold text-ink">{i + 1}</span>
                </div>
                <h3 className="mt-5 text-lg font-extrabold">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/75">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── SDGs ── */}
      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <div className="section-eyebrow justify-center">Global goals</div>
        <h2 className="text-2xl font-extrabold md:text-3xl">Aligned with the UN Sustainable Development Goals</h2>
        <ul className="mt-9 flex flex-wrap justify-center gap-3" data-reveal>
          {sdgs.map((g) => (
            <li key={g.num} className="clay flex items-center gap-3 !rounded-full py-2 pl-2 pr-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-extrabold text-white shadow-[inset_0_-3px_0_rgba(0,0,0,.2)]" style={{ background: g.color }}>{g.num}</span>
              <span className="font-bold">SDG {g.num}: {g.label}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ── ENROLLMENT CTA ── */}
      <section id="waitlist" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-24 sm:px-6">
        <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#0F6E56] via-[#0B5E4A] to-[#063B31] px-6 py-12 text-white shadow-[0_40px_80px_-40px_rgba(6,59,49,.8),inset_0_2px_0_rgba(255,255,255,.15)] sm:px-10 md:py-16">
          <div className="blobs" aria-hidden="true">
            <span style={{ width: 360, height: 360, background: '#FFB020', top: -170, right: -60, opacity: .35 }} />
            <span style={{ width: 320, height: 320, background: '#7C5CFF', bottom: -170, left: -60, opacity: .4 }} />
          </div>
          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[.08em] text-[#FFD37A]">
                <span className="h-2 w-2 rounded-full bg-[#FFB020]" aria-hidden="true" /> Waitlist open
              </span>
              <h2 className="mt-5 text-4xl font-extrabold leading-[1.06] md:text-5xl">Be first through the door.</h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-teal-50/90">Our programs open one at a time, and the waitlist hears first. Schools can book a free Spark Workshop today.</p>
              <ul className="mt-7 space-y-3">
                {['Hear first when each program opens', 'Early places in the first cohorts', 'One email at a time. No spam.'].map((t) => (
                  <li key={t} className="flex items-center gap-3 font-semibold"><CheckCircle size={22} weight="fill" color="#FFB020" aria-hidden="true" />{t}</li>
                ))}
              </ul>
            </div>
            <Suspense fallback={<div className="h-[420px] rounded-3xl bg-white/10" />}>
              <WaitlistForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
