import { S } from '../styles'

interface BarProps {
  pct: number
  color: string
}

export function Bar({ pct, color }: BarProps) {
  return (
    <div style={S.barTrack}>
      <div style={{ ...S.barFill, width: `${pct}%`, background: color }} />
      <span style={S.barPct}>{pct}%</span>
    </div>
  )
}
