import { MAP_REGIONS } from '../data/gameData'
import { S } from '../styles'
import type { Marker } from '../types'

interface MapViewProps {
  markers: Marker[]
  hovered: string | null
  setHovered: (key: string | null) => void
  selected: string | null
  setSelected: (key: string | null) => void
}

export function MapView({ markers, hovered, setHovered, selected, setSelected }: MapViewProps) {
  return (
    <div style={S.mapBox}>
      {/* Stylized Lands Between backdrop */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={S.mapSvg}>
        <defs>
          <radialGradient id="erglow" cx="62%" cy="33%" r="55%">
            <stop offset="0%" stopColor="#3a3221" />
            <stop offset="55%" stopColor="#221c14" />
            <stop offset="100%" stopColor="#14110c" />
          </radialGradient>
          <filter id="soft">
            <feGaussianBlur stdDeviation="0.4" />
          </filter>
        </defs>
        <rect width="100" height="100" fill="url(#erglow)" />
        {/* coarse landmass blobs */}
        <g fill="#1d1810" stroke="#2c2418" strokeWidth="0.3" opacity="0.85" filter="url(#soft)">
          <path d="M30,55 Q40,40 55,45 Q70,42 78,55 Q82,68 70,74 Q55,80 42,76 Q30,70 30,55 Z" />
          <path d="M20,30 Q34,24 44,34 Q40,46 30,46 Q20,44 20,30 Z" />
          <path d="M58,28 Q70,26 76,36 Q72,46 60,44 Q54,38 58,28 Z" />
          <path d="M62,8 Q74,6 78,18 Q70,24 60,20 Q56,14 62,8 Z" />
          <path d="M36,78 Q44,74 48,84 Q42,92 34,88 Q32,82 36,78 Z" />
        </g>
        {/* the Erdtree marker */}
        <g opacity="0.5">
          <line x1="62" y1="33" x2="62" y2="20" stroke="#d4a017" strokeWidth="0.4" />
          <circle cx="62" cy="20" r="3.4" fill="#d4a017" opacity="0.25" filter="url(#soft)" />
        </g>
        {/* region grid */}
        <g stroke="#2a231a" strokeWidth="0.12" opacity="0.5">
          {[20, 40, 60, 80].map((v) => (
            <line key={'h' + v} x1="0" y1={v} x2="100" y2={v} />
          ))}
          {[20, 40, 60, 80].map((v) => (
            <line key={'v' + v} x1={v} y1="0" x2={v} y2="100" />
          ))}
        </g>
      </svg>

      {/* markers */}
      {markers.map((m) => {
        const key = m.cat.key + m.id
        const active = hovered === key || selected === key
        return (
          <button
            key={key}
            onMouseEnter={() => setHovered(key)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setSelected(selected === key ? null : key)}
            className="marker"
            style={{
              ...S.marker,
              left: `${m.mx * 100}%`,
              top: `${m.my * 100}%`,
              width: active ? 18 : 12,
              height: active ? 18 : 12,
              background: m.done ? m.cat.color : 'transparent',
              border: m.done ? `1px solid ${m.cat.color}` : '2px solid #6b6259',
              boxShadow: m.done
                ? `0 0 ${active ? 12 : 7}px ${m.cat.color}`
                : active
                  ? '0 0 8px #6b6259'
                  : 'none',
              zIndex: active ? 30 : m.done ? 10 : 5,
            }}
          >
            {active && (
              <span style={S.tooltip}>
                <span style={{ ...S.tipDot, background: m.done ? m.cat.color : '#6b6259' }} />
                <span>
                  <span style={S.tipName}>{m.name}</span>
                  <span style={S.tipMeta}>
                    {m.cat.label} · {MAP_REGIONS[m.region]} · {m.done ? 'Completed' : 'Remaining'}
                  </span>
                </span>
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
