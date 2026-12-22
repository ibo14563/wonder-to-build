import { img } from './A';

// The five units share the characters from the street. `Off` covers each light until the wire reaches it.
const Off = {
  light: () => <><circle cx="1265" cy="766" r="57" fill="#1F5B38" /><path d="M1372 650h100v190h-100z" fill="#FBF8F3" /></>,
  sense: () => <image href={img('units/sense-off.webp')} x="130" y="700" width="450" height="330" />,
  move: () => <><path d="M700 450h60v108h-60zM760 495h32v63h-32z" fill="#FBF8F3" /><path d="M759 450h33v46h-33z" fill="#FDEDD8" /></>,
  show: () => <g fill="#16377C">{[720, 789, 858, 928].map((y) => <circle key={y} cx="728" cy={y} r="29.5" />)}</g>,
};

export default function UnitArt({ id }) {
  const p = { viewBox: '0 0 220 160', 'aria-hidden': true, className: 'art' };
  if (id === 'studio') return (
    <svg {...p}><rect width="220" height="160" fill="#2459C4" /><path d="M0 40h220M0 80h220M0 120h220M44 0v160M88 0v160M132 0v160M176 0v160" stroke="#FFFDF9" strokeOpacity=".16" strokeWidth="2" /><g fill="none" stroke="#FFFDF9" strokeWidth="4" strokeDasharray="9 8" strokeLinejoin="round" strokeLinecap="round" className="plan"><rect x="62" y="58" width="96" height="70" rx="12" /><path d="M110 58V34M84 128v14M136 128v14" /><circle cx="110" cy="26" r="9" /></g><text x="110" y="106" textAnchor="middle" fill="#FFD23F" fontFamily="Rubik Variable, Arial" fontWeight="700" fontSize="40">?</text></svg>
  );
  const Cover = Off[id];
  return (
    <span className="art art-pic">
      <img src={img(`units/${id}-560.webp`)} srcSet={`${img(`units/${id}-560.webp`)} 560w, ${img(`units/${id}-1120.webp`)} 1120w`} sizes="(max-width: 619px) 86vw, 280px" alt="" width="1536" height="1120" loading="lazy" />
      {Cover && <svg viewBox="0 0 1536 1120" aria-hidden="true"><Cover /></svg>}
    </span>
  );
}
