import { useState } from 'react'
import type { DragEvent } from 'react'
import { Upload, AlertCircle } from 'lucide-react'
import { S } from '../styles'

interface LandingProps {
  onPick: () => void
  onDemo: () => void
  onDrop: (file: File) => void
  parsing: boolean
  error: string | null
}

export function Landing({ onPick, onDemo, onDrop, parsing, error }: LandingProps) {
  const [drag, setDrag] = useState(false)
  return (
    <div style={S.landing}>
      <div
        onDragOver={(e: DragEvent) => {
          e.preventDefault()
          setDrag(true)
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e: DragEvent) => {
          e.preventDefault()
          setDrag(false)
          const f = e.dataTransfer.files?.[0]
          if (f) onDrop(f)
        }}
        style={{ ...S.dropZone, borderColor: drag ? '#d4a017' : '#3a332b', background: drag ? '#211c16' : '#1a1611' }}
      >
        <div style={S.dropGlow} />
        <Upload size={34} color="#d4a017" />
        <h2 style={S.dropTitle}>
          Drop your <code style={S.code}>ER0000.sl2</code> here
        </h2>
        <p style={S.dropSub}>
          or{' '}
          <button onClick={onPick} style={S.linkBtn}>
            browse for the file
          </button>
        </p>
        {parsing && <div style={S.parsing}>Decrypting save data…</div>}
        {error && (
          <div style={S.errorBox}>
            <AlertCircle size={15} /> {error}
          </div>
        )}
      </div>

      <div style={S.privacy}>
        <strong style={{ color: '#d4a017' }}>Your save never leaves this device.</strong> Decryption (AES-128-CBC) runs
        entirely in your browser — open the network tab and watch: nothing uploads.
      </div>

      <div style={S.where}>
        <div style={S.whereTitle}>Where is my save?</div>
        <div style={S.wherePath}>
          <span style={S.os}>Windows</span>
          <code style={S.codeSm}>C:\Users\&lt;you&gt;\AppData\Roaming\EldenRing\&lt;SteamID&gt;\ER0000.sl2</code>
        </div>
        <div style={S.wherePath}>
          <span style={S.os}>Steam Deck</span>
          <code style={S.codeSm}>~/.local/share/Steam/steamapps/compatdata/1245620/pfx/.../EldenRing/&lt;id&gt;/ER0000.sl2</code>
        </div>
      </div>

      <button onClick={onDemo} style={S.demoBtn}>
        Try it with demo data →
      </button>
    </div>
  )
}
