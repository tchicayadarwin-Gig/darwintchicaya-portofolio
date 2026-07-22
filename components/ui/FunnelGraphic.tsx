export default function FunnelGraphic() {
  return (
    <svg
      viewBox="0 0 420 420"
      role="img"
      aria-label="Illustration d'un tunnel de conversion : visiteurs, leads puis clients"
      style={{ width: "100%", height: "auto", maxWidth: 420 }}
    >
      <defs>
        <linearGradient id="funnelStroke" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <radialGradient id="funnelGlow" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="210" cy="210" r="200" fill="url(#funnelGlow)" />

      {/* Corps du tunnel : trois segments qui se resserrent */}
      <path
        d="M40 60 L380 60 L300 180 L120 180 Z"
        fill="none"
        stroke="url(#funnelStroke)"
        strokeWidth="2.5"
        opacity="0.9"
      />
      <path
        d="M120 180 L300 180 L255 280 L165 280 Z"
        fill="none"
        stroke="url(#funnelStroke)"
        strokeWidth="2.5"
        opacity="0.75"
      />
      <path d="M165 280 L255 280 L225 360 L195 360 Z" fill="none" stroke="url(#funnelStroke)" strokeWidth="2.5" />

      {/* Points animés qui descendent le tunnel, du large vers l'étroit */}
      <circle r="5" fill="#a78bfa">
        <animateMotion dur="4s" repeatCount="indefinite" path="M70,75 C150,140 190,220 210,340" />
      </circle>
      <circle r="4" fill="#f59e0b">
        <animateMotion dur="4s" begin="1.1s" repeatCount="indefinite" path="M200,75 C210,150 205,230 210,340" />
      </circle>
      <circle r="5" fill="#a78bfa">
        <animateMotion dur="4s" begin="2.2s" repeatCount="indefinite" path="M340,75 C260,150 225,225 210,340" />
      </circle>

      <text x="210" y="45" textAnchor="middle" fontSize="13" fill="#c9c4de" fontFamily="var(--font-mono)">
        Visiteurs
      </text>
      <text x="210" y="205" textAnchor="middle" fontSize="12" fill="#c9c4de" fontFamily="var(--font-mono)">
        Leads
      </text>
      <text x="210" y="390" textAnchor="middle" fontSize="12" fill="#f4f2fb" fontFamily="var(--font-mono)" fontWeight="700">
        Clients
      </text>
    </svg>
  );
}
