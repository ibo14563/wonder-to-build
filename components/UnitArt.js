// One small moving picture per unit.
export default function UnitArt({ id }) {
  const p = { viewBox: '0 0 220 160', 'aria-hidden': true, className: `art art-${id}` };
  if (id === 'light') return (
    <svg {...p}><rect width="220" height="160" fill="#8CC8F2" /><rect y="128" width="220" height="32" fill="#53607A" /><path d="M110 92v40" stroke="#0C1428" strokeWidth="10" /><rect x="82" y="14" width="56" height="96" rx="14" fill="#0C1428" /><circle cx="110" cy="33" r="11" className="r" /><circle cx="110" cy="62" r="11" className="y" /><circle cx="110" cy="91" r="11" className="g" /></svg>
  );
  if (id === 'sense') return (
    <svg {...p}><rect width="220" height="160" fill="#27478A" /><circle cx="42" cy="34" r="2.5" fill="#FFFDF9" /><circle cx="176" cy="26" r="2.5" fill="#FFFDF9" /><circle cx="196" cy="62" r="2" fill="#FFFDF9" /><path d="M110 44 58 140h104z" fill="#FFD23F" className="beam" /><path d="M94 46v-6a16 16 0 0 1 32 0v6z" fill="#FFF1A8" className="bulb" /><rect y="140" width="220" height="20" fill="#0C1428" /></svg>
  );
  if (id === 'move') return (
    <svg {...p}><rect width="220" height="160" fill="#DDF0E1" /><rect y="138" width="220" height="22" fill="#B9DDC0" /><path d="M74 66h72l-8 74H82z" fill="#2A9D3F" /><g className="flap"><rect x="68" y="54" width="84" height="13" rx="6" fill="#14213D" /></g><path d="M46 84q12 12 0 24M34 76q20 20 0 40" fill="none" stroke="#1E7A30" strokeWidth="5" strokeLinecap="round" className="echo" /></svg>
  );
  if (id === 'problem') return (
    <svg {...p}><rect width="220" height="160" fill="#FFF1A8" /><g fill="#E3B58F"><circle cx="66" cy="84" r="19" /><circle cx="154" cy="84" r="19" /></g><path d="M36 160v-16a30 30 0 0 1 60 0v16z" fill="#C1121F" /><path d="M124 160v-16a30 30 0 0 1 60 0v16z" fill="#2F6FDE" /><g className="ask"><path d="M52 14h54a10 10 0 0 1 10 10v18a10 10 0 0 1-10 10H82l-10 10V52H52a10 10 0 0 1-10-10V24a10 10 0 0 1 10-10z" fill="#FFFDF9" /><path d="M56 28h46M56 39h28" stroke="#14213D" strokeWidth="5" strokeLinecap="round" /></g><g className="tell"><path d="M134 24h40a9 9 0 0 1 9 9v12a9 9 0 0 1-9 9h-12l-9 9v-9h-19a9 9 0 0 1-9-9V33a9 9 0 0 1 9-9z" fill="#14213D" /><circle cx="140" cy="39" r="4" fill="#FFFDF9" /><circle cx="154" cy="39" r="4" fill="#FFFDF9" /><circle cx="168" cy="39" r="4" fill="#FFFDF9" /></g></svg>
  );
  if (id === 'show') return (
    <svg {...p}><rect width="220" height="160" fill="#C1121F" /><path d="M20 0 78 118h64L200 0z" fill="#E0484F" /><rect x="40" y="118" width="140" height="42" fill="#14213D" /><g className="hop"><circle cx="110" cy="48" r="14" fill="#E3B58F" /><path d="M94 104V80a16 16 0 0 1 32 0v24z" fill="#FFFDF9" /><path d="M97 76 78 48M123 76l19-28" stroke="#FFFDF9" strokeWidth="9" strokeLinecap="round" /><path d="M102 104v14M118 104v14" stroke="#0C1428" strokeWidth="8" /></g><path d="M70 20l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1zM162 14l4 8 9 1-6 6 1 9-8-4-8 4 1-9-6-6 9-1z" fill="#FFD23F" className="stars" /></svg>
  );
  if (id === 'studio') return (
    <svg {...p}><rect width="220" height="160" fill="#2459C4" /><path d="M0 40h220M0 80h220M0 120h220M44 0v160M88 0v160M132 0v160M176 0v160" stroke="#FFFDF9" strokeOpacity=".16" strokeWidth="2" /><g fill="none" stroke="#FFFDF9" strokeWidth="4" strokeDasharray="9 8" strokeLinejoin="round" strokeLinecap="round" className="plan"><rect x="62" y="58" width="96" height="70" rx="12" /><path d="M110 58V34M84 128v14M136 128v14" /><circle cx="110" cy="26" r="9" /></g><text x="110" y="106" textAnchor="middle" fill="#FFD23F" fontFamily="Rubik Variable, Arial" fontWeight="700" fontSize="40">?</text></svg>
  );
  return null;
}
