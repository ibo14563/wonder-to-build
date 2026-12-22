// The mark: two jumper wires make a W and hold up an LED.
export function Mark({ size = 40, title }) {
  return (
    <svg className="mark" width={size} height={size} viewBox="0 0 48 48" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : 'true'}>
      <path className="mark-w" d="M6.5 13v13.2a8.75 8.75 0 0 0 17.5 0a8.75 8.75 0 0 0 17.5 0V13" fill="none" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path className="mark-led" d="M17.2 18.6v-4.9a6.8 6.8 0 0 1 13.6 0v4.9z" />
    </svg>
  );
}

export default function Logo({ size = 38 }) {
  return (
    <span className="logo">
      <Mark size={size} />
      <span className="logo-word">Wonder to Bu<span className="logo-i">ı</span>ld</span>
    </span>
  );
}
