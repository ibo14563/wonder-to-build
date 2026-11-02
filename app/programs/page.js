import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowRight, Cpu, WifiHigh, Brain, ShieldCheck, Robot } from '@phosphor-icons/react/dist/ssr';
import Catalog from '../../components/Catalog';
import { programs } from '../../lib/programs';

export const metadata = { title: 'Programs — Wonder to Build' };

const tracks = [
  { track: 'Track 1', name: 'Foundation', tools: 'Arduino Uno, circuits, sensors, actuators, basic code', desc: 'Learn to make physical things respond to the real world.', Icon: Cpu, surface: '#FFF3D6', tint: '#F59E0B' },
  { track: 'Track 2', name: 'Connected', tools: 'ESP32, Wi-Fi, IoT protocols, cloud dashboards', desc: 'Your projects connect to the internet and share data in real time.', Icon: WifiHigh, surface: '#DDF5EC', tint: '#10A37F' },
  { track: 'Track 3', name: 'Intelligent', tools: 'TinyML, Edge Impulse, AI on microcontrollers', desc: 'Your projects don’t just respond. They learn, right on the microcontroller.', Icon: Brain, surface: '#ECE8FF', tint: '#7C5CFF' },
];

export default function Programs() {
  return (
    <>
      <section className="relative -mt-[76px] overflow-hidden pt-[76px]">
        <div className="blobs" aria-hidden="true">
          <span style={{ width: 480, height: 480, background: '#9FE1CB', top: -140, left: -140 }} />
          <span style={{ width: 420, height: 420, background: '#FFE2A6', top: 20, right: -120 }} />
        </div>
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pb-16 pt-12 md:pt-20 lg:grid-cols-[1.1fr_1fr]">
          <div className="anim-rise">
            <div className="section-eyebrow">Programs</div>
            <h1 className="text-[2.5rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-[3.6rem]">
              Eight paths to building <span className="text-brand">something real.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">From your first circuit to your first AI model. Choose the program that meets you where you are.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#catalog" className="btn-primary">Browse the catalog <ArrowRight size={18} weight="bold" aria-hidden="true" /></a>
              <Link href="/#waitlist" className="btn-secondary">Join the waitlist</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 anim-rise" style={{ animationDelay: '.1s' }}>
            <div className="clay-photo row-span-2 h-full min-h-[300px] -rotate-1"><img src="/images/students-tablets.jpg" alt="DBIS students taking notes on tablets during a Spark Workshop" width="1024" height="768" className="h-full w-full object-cover" /></div>
            <div className="clay-photo h-36 rotate-2 md:h-44"><img src="/images/student-arduino.jpg" alt="Student examining an Arduino during the workshop" width="1024" height="768" className="h-full w-full object-cover" /></div>
            <div className="clay-photo h-36 -rotate-1 md:h-44"><img src="/images/volunteer-explaining.jpg" alt="Volunteer explaining a robotics project to students at DBIS" width="1024" height="768" className="h-full w-full object-cover" /></div>
          </div>
        </div>
      </section>

      <section id="catalog" className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-24">
        <h2 className="sr-only">Program catalog</h2>
        <Catalog items={programs} detailed />
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div data-reveal>
            <div className="section-eyebrow">Curriculum tracks</div>
            <h2 className="section-title">Three progressive tracks</h2>
            <p className="section-sub">Every track starts in free simulation, so the price of hardware never decides who gets to learn.</p>
          </div>
          <ol className="grid gap-6 md:grid-cols-3" data-reveal>
            {tracks.map((t) => (
              <li key={t.name} className="clay clay-lift p-7">
                <span className="flex h-16 w-16 items-center justify-center rounded-[20px]" style={{ background: t.surface, boxShadow: 'inset 3px 3px 6px rgba(255,255,255,.85), inset -3px -4px 8px rgba(11,42,36,.08)' }}>
                  <t.Icon size={34} weight="duotone" color={t.tint} aria-hidden="true" />
                </span>
                <p className="mt-5 text-sm font-extrabold" style={{ color: t.tint }}>{t.track}</p>
                <h3 className="text-xl font-extrabold">{t.name}</h3>
                <p className="mt-2 leading-relaxed text-muted">{t.desc}</p>
                <p className="mt-4 rounded-2xl bg-canvas px-4 py-3 text-sm font-semibold text-ink/80">{t.tools}</p>
              </li>
            ))}
          </ol>
          <div className="clay-tinted mt-6 flex flex-col gap-5 bg-gradient-to-br from-[#DDF5EC] to-[#E0F0FF] p-7 md:flex-row md:items-center" data-reveal>
            <div className="flex gap-3">
              <ShieldCheck size={40} weight="duotone" color="#0F6E56" aria-hidden="true" />
              <Robot size={40} weight="duotone" color="#2E90FA" aria-hidden="true" />
            </div>
            <p className="text-lg font-semibold text-ink">In every program: a module on intellectual property and attribution, and one on using AI as an engineering tool. Every student learns to document, credit and protect original work.</p>
          </div>
        </div>
      </section>
    </>
  );
}
