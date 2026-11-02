import { Student, Buildings, ChalkboardTeacher, HandHeart, GlobeHemisphereEast } from '@phosphor-icons/react/dist/ssr';
import Counter from './Counter';
import { pilotStats } from '../lib/site';

const icons = { Student, Buildings, ChalkboardTeacher, HandHeart, GlobeHemisphereEast };

// The five real numbers from the pilot workshop, as a clay strip.
export default function PilotStats() {
  return (
    <ul className="clay grid grid-cols-2 gap-2 p-3 sm:grid-cols-3 lg:grid-cols-5" data-reveal>
      {pilotStats.map((s) => {
        const Icon = icons[s.icon];
        return (
          <li key={s.label} className="flex items-center gap-3 rounded-[20px] px-4 py-4 transition-colors hover:bg-canvas last:col-span-2 sm:last:col-span-1">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-50"><Icon size={26} weight="duotone" color="#0F6E56" aria-hidden="true" /></span>
            <span>
              <span className="block text-3xl font-extrabold leading-none text-ink"><Counter value={s.value} /></span>
              <span className="mt-1 block text-sm font-semibold text-muted">{s.label}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
