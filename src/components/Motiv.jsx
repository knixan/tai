// Enkla tecknade motiv som visas tills de riktiga bilderna finns i src/bilder.
const G = 'var(--gron)', C = 'var(--cerise)', M = '#0f4a22', L = '#1a6b33', S = '#c9d1c6'

const Person = ({ har }) => (
  <g>
    <path d="M60 300c4-62 34-84 86-92h28c52 8 82 30 86 92z" fill={L} />
    <path d="M104 300c2-40 8-66 22-88l34 26 34-26c14 22 20 48 22 88z" fill={C} />
    <path d="M160 238l34-26c14 22 20 48 22 88h-44z" fill="#000" opacity=".2" />
    <path d="M138 176h44v40l-22 20-22-20z" fill="#5aa06c" />
    <ellipse cx="160" cy="142" rx="38" ry="48" fill="#7cbd8b" />
    <path d="M160 94c24 0 38 22 38 48s-14 48-38 48z" fill="#000" opacity=".14" />
    {har}
  </g>
)

const MOTIV = {
  hantel: (
    <g transform="rotate(-18 160 160)">
      <rect x="60" y="148" width="200" height="24" fill={S} />
      <rect x="60" y="162" width="200" height="10" fill="#000" opacity=".25" />
      {[[30, 100, 34, 120, C], [68, 76, 34, 168, G], [218, 76, 34, 168, G], [256, 100, 34, 120, C]].map(([x, y, w, h, f]) => (
        <g key={x}><rect x={x} y={y} width={w} height={h} rx="5" fill={f} /><rect x={x + w * .62} y={y} width={w * .38} height={h} rx="5" fill="#000" opacity=".25" /></g>
      ))}
    </g>
  ),
  maskin: (
    <g>
      <rect x="78" y="30" width="10" height="260" fill={S} /><rect x="232" y="30" width="10" height="260" fill={S} />
      <rect x="66" y="22" width="188" height="18" fill={L} />
      <path d="M160 40v80" stroke={S} strokeWidth="5" />
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}><rect x="94" y={(i < 3 ? 104 : 126) + i * 20} width="132" height="16" rx="2" fill={i < 3 ? C : L} /><rect x="94" y={(i < 3 ? 112 : 134) + i * 20} width="132" height="8" rx="2" fill="#000" opacity=".22" /></g>
      ))}
      <circle cx="160" cy="40" r="17" fill={G} /><circle cx="160" cy="40" r="6" fill="#06170f" />
    </g>
  ),
  spinning: (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M50 284h84M206 284h74" stroke={S} strokeWidth="12" />
      <path d="M92 280l34-92M242 280l-22-66" stroke={L} strokeWidth="14" />
      <path d="M112 116l22 92 88-4 -4-116" stroke={S} strokeWidth="14" />
      <path d="M78 110h66" stroke={C} strokeWidth="20" />
      <path d="M218 88h40c12 0 12 24-4 24" stroke={C} strokeWidth="12" />
      <circle cx="222" cy="208" r="56" fill="#0a3718" stroke={G} strokeWidth="13" />
      <circle cx="222" cy="208" r="13" fill={S} />
      <path d="M134 208l20 34m-14 2h30" stroke={C} strokeWidth="10" /><circle cx="134" cy="208" r="17" fill={L} />
    </g>
  ),
  kettlebell: (
    <g>
      <path d="M112 150c-26-94 122-94 96 0" fill="none" stroke={S} strokeWidth="26" />
      <circle cx="160" cy="202" r="84" fill={C} />
      <path d="M160 118a84 84 0 0 1 0 168c42-34 42-134 0-168z" fill="#000" opacity=".2" />
      <circle cx="160" cy="204" r="42" fill="#06170f" />
      <text x="160" y="219" textAnchor="middle" fill="#fff" fontSize="42" className="motiv-text">24</text>
      <path d="M94 176c8-24 22-36 40-44" fill="none" stroke="#fff" opacity=".5" strokeWidth="6" strokeLinecap="round" />
    </g>
  ),
  rep: (
    <g fill="none" strokeLinecap="round" strokeWidth="20">
      <path d="M20 190c30-110 60-110 90 0s60 110 90 0 60-90 92-20" stroke={C} />
      <path d="M20 240c30-90 60-90 90 0s60 60 90 0 60-70 92-20" stroke={G} />
      <path d="M20 184c30-110 60-110 90 0" stroke="#fff" strokeOpacity=".35" strokeWidth="5" />
    </g>
  ),
  matta: (
    <g>
      <path d="M96 236h190l-14 44H96z" fill={L} />
      <rect x="96" y="124" width="150" height="112" fill={C} /><rect x="96" y="194" width="150" height="42" fill="#000" opacity=".2" />
      <ellipse cx="246" cy="180" rx="28" ry="56" fill="#a82567" />
      <ellipse cx="96" cy="180" rx="34" ry="56" fill={C} stroke="#7d194b" strokeWidth="4" />
      <path d="M96 180c0-14 12-12 12 4s-24 22-24-6 32-34 32 4-40 44-40 0" fill="none" stroke="#7d194b" strokeWidth="5" />
    </g>
  ),
  lokal: (
    <g>
      <path d="M0 0h320v320H0z" fill={M} /><path d="M90 90h140v110H90z" fill="#0a3718" />
      <path d="M0 320L90 200h140l90 120z" fill="#06170f" />
      <path d="M0 0l90 90v110L0 320z" fill="#0c4120" />
      <path d="M40 40l60 58M280 40l-60 58" stroke={C} strokeWidth="7" /><path d="M130 100h60" stroke={G} strokeWidth="5" />
    </g>
  ),
  person1: <Person har={<><path d="M118 146c-6-66 90-76 84 0-8-32-24-38-42-38s-34 8-42 38z" fill="#06170f" /><circle cx="160" cy="80" r="22" fill="#06170f" /></>} />,
  person2: <Person har={<><path d="M120 134c-4-56 84-60 80 0-12-22-68-22-80 0z" fill="#06170f" /><path d="M123 150c2 60 72 60 74 0-8 18-20 22-37 22s-29-4-37-22z" fill="#06170f" /></>} />,
  person3: <Person har={<path d="M160 86c-50 0-50 50-48 122l22 6c-10-40-12-70 2-96 20 14 44 14 50 6 10 30 8 56 0 90l22-6c2-72 2-122-48-122z" fill="#06170f" />} />,
}

export default function Motiv({ namn }) {
  return (
    <svg className="motiv" viewBox="0 0 320 300" preserveAspectRatio={namn.startsWith('person') || namn === 'lokal' ? 'xMidYMax slice' : 'xMidYMid meet'} aria-hidden="true">
      {MOTIV[namn]}
    </svg>
  )
}
