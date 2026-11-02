// The mark: a "W" drawn as a circuit trace (build), with a spark above it (wonder).
export function LogoMark({ size = 40, light = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className="shrink-0">
      <rect x="2" y="2" width="44" height="44" rx="14" fill={light ? '#FFFFFF' : '#0F6E56'} />
      <path d="M8 16a12 12 0 0 1 12-12h12" fill="none" stroke={light ? '#E6F7F1' : '#2FA582'} strokeWidth="2.5" strokeLinecap="round" opacity=".8" />
      <path d="M11 19 17 34.5 24 23.5 31 34.5 37 19" fill="none" stroke={light ? '#0F6E56' : '#FFFFFF'} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="11" cy="19" r="3.4" fill={light ? '#FFFFFF' : '#0F6E56'} stroke={light ? '#0F6E56' : '#FFFFFF'} strokeWidth="2.4" />
      <circle cx="37" cy="19" r="3.4" fill={light ? '#FFFFFF' : '#0F6E56'} stroke={light ? '#0F6E56' : '#FFFFFF'} strokeWidth="2.4" />
      <path d="M24 7c.6 3.4 1.5 4.3 5 5-3.5.7-4.4 1.6-5 5-.6-3.4-1.5-4.3-5-5 3.5-.7 4.4-1.6 5-5Z" fill="#FFB020" />
    </svg>
  );
}

export default function Logo({ light = false, size = 40 }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark size={size} light={light} />
      <span className={`text-[1.0625rem] font-extrabold tracking-tight ${light ? 'text-white' : 'text-ink'}`}>
        Wonder <span className={`font-semibold ${light ? 'text-teal-200' : 'text-muted'}`}>to</span> <span className={light ? 'text-white' : 'text-brand'}>Build</span>
      </span>
    </span>
  );
}
