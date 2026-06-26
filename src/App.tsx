import { useState, useMemo, useRef, useCallback } from 'react'
import type { ChangeEvent } from 'react'
import { MapPin, Filter, Eye, EyeOff, ChevronDown, AlertCircle, Search } from 'lucide-react'

import { MAP_REGIONS, CATEGORIES } from './data/gameData'
import { parseSaveFile } from './lib/saveParser'
import { analyzeSlot } from './lib/analysis'
import { S, CSS } from './styles'
import { Landing } from './components/Landing'
import { Bar } from './components/Bar'
import { MapView } from './components/MapView'
import type { CategoryKey, Completion, Marker, Slot, Stats } from './types'

/* ============================================================
   ELDEN RING SAVE TRACKER — Tarnished's Ledger
   All parsing happens in your browser. No file is uploaded.
   ============================================================ */

export default function App() {
  const [slots, setSlots] = useState<Slot[] | null>(null)
  const [activeSlot, setActiveSlot] = useState(0)
  const [completion, setCompletion] = useState<Completion | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [parsing, setParsing] = useState(false)
  const [demo, setDemo] = useState(false)

  const [activeCats, setActiveCats] = useState<Set<CategoryKey>>(
    () => new Set(CATEGORIES.map((c) => c.key)),
  )
  const [showDone, setShowDone] = useState(true)
  const [showTodo, setShowTodo] = useState(true)
  const [regionFilter, setRegionFilter] = useState('all')
  const [hovered, setHovered] = useState<string | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const [query, setQuery] = useState('')

  const fileRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback(async (file: File) => {
    setError(null)
    setParsing(true)
    setDemo(false)
    try {
      const buf = await file.arrayBuffer()
      const parsed = await parseSaveFile(buf)
      const used = parsed.filter((s) => s.used)
      if (used.length === 0) throw new Error('No character data found in any slot.')
      setSlots(used)
      setActiveSlot(0)
      setCompletion(analyzeSlot(used[0].bytes))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not read this file.')
      setSlots(null)
      setCompletion(null)
    } finally {
      setParsing(false)
    }
  }, [])

  const loadDemo = useCallback(() => {
    // Deterministic demo: mark a believable mid-game spread as complete.
    setError(null)
    setDemo(true)
    setSlots(null)
    const comp: Completion = {}
    let n = 0
    for (const cat of CATEGORIES) {
      comp[cat.key] = {}
      for (const item of cat.data) {
        comp[cat.key][item.id] = n++ % 5 < 2
      }
    }
    setCompletion(comp)
  }, [])

  const onSlotChange = (idx: number) => {
    setActiveSlot(idx)
    if (slots) setCompletion(analyzeSlot(slots[idx].bytes))
  }

  const stats = useMemo<Stats | null>(() => {
    if (!completion) return null
    const per: Stats['per'] = {}
    let totalDone = 0
    let totalAll = 0
    for (const cat of CATEGORIES) {
      const done = cat.data.filter((it) => completion[cat.key]?.[it.id]).length
      per[cat.key] = { done, total: cat.data.length }
      totalDone += done
      totalAll += cat.data.length
    }
    return { per, totalDone, totalAll, pct: totalAll ? Math.round((totalDone / totalAll) * 100) : 0 }
  }, [completion])

  // Markers honoring all filters.
  const markers = useMemo<Marker[]>(() => {
    if (!completion) return []
    const out: Marker[] = []
    const q = query.trim().toLowerCase()
    for (const cat of CATEGORIES) {
      if (!activeCats.has(cat.key)) continue
      for (const item of cat.data) {
        const done = !!completion[cat.key]?.[item.id]
        if (done && !showDone) continue
        if (!done && !showTodo) continue
        if (regionFilter !== 'all' && item.region !== regionFilter) continue
        if (q && !item.name.toLowerCase().includes(q)) continue
        out.push({ ...item, cat, done })
      }
    }
    return out
  }, [completion, activeCats, showDone, showTodo, regionFilter, query])

  const listItems = markers

  const toggleCat = (k: CategoryKey) => {
    setActiveCats((prev) => {
      const n = new Set(prev)
      if (n.has(k)) n.delete(k)
      else n.add(k)
      return n
    })
  }

  return (
    <div style={S.root}>
      <style>{CSS}</style>

      {/* Header */}
      <header style={S.header}>
        <div style={S.headInner}>
          <div>
            <div style={S.eyebrow}>TARNISHED'S LEDGER</div>
            <h1 style={S.title}>Elden Ring Save Tracker</h1>
          </div>
          <div style={S.headRight}>
            {(slots || demo) && stats && (
              <div style={S.headPct}>
                <span style={S.headPctNum}>{stats.pct}%</span>
                <span style={S.headPctLbl}>complete</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {!completion ? (
        <Landing
          onPick={() => fileRef.current?.click()}
          onDemo={loadDemo}
          onDrop={handleFile}
          parsing={parsing}
          error={error}
        />
      ) : (
        <main style={S.main}>
          {/* Left: controls + stats */}
          <aside style={S.sidebar}>
            {demo && (
              <div style={S.demoBanner}>
                <AlertCircle size={14} /> Demo data — load your ER0000.sl2 for real progress.
              </div>
            )}

            {slots && slots.length > 1 && (
              <div style={S.block}>
                <label style={S.blockLabel}>Character slot</label>
                <div style={S.selectWrap}>
                  <select value={activeSlot} onChange={(e) => onSlotChange(Number(e.target.value))} style={S.select}>
                    {slots.map((s, i) => (
                      <option key={s.index} value={i}>
                        Slot {s.index + 1}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={15} style={S.selectChev} />
                </div>
              </div>
            )}

            <div style={S.block}>
              <div style={S.overallRow}>
                <span style={S.blockLabel}>Overall</span>
                <span style={S.overallCount}>
                  {stats!.totalDone} / {stats!.totalAll}
                </span>
              </div>
              <Bar pct={stats!.pct} color="#d4a017" />
            </div>

            <div style={S.block}>
              <label style={S.blockLabel}>
                <Filter size={12} style={{ marginRight: 6 }} />
                Categories
              </label>
              {CATEGORIES.map((cat) => {
                const st = stats!.per[cat.key]
                const on = activeCats.has(cat.key)
                return (
                  <button
                    key={cat.key}
                    onClick={() => toggleCat(cat.key)}
                    className="cat-row"
                    style={{ ...S.catRow, opacity: on ? 1 : 0.42 }}
                  >
                    <span style={{ ...S.catDot, background: cat.color }} />
                    <cat.Icon size={15} color={cat.color} style={{ flexShrink: 0 }} />
                    <span style={S.catName}>{cat.label}</span>
                    <span style={S.catCount}>
                      {st.done}/{st.total}
                    </span>
                  </button>
                )
              })}
            </div>

            <div style={S.block}>
              <label style={S.blockLabel}>Show</label>
              <div style={S.toggleRow}>
                <button
                  onClick={() => setShowDone((v) => !v)}
                  className="toggle"
                  style={{ ...S.toggleBtn, ...(showDone ? S.toggleOn : {}) }}
                >
                  {showDone ? <Eye size={13} /> : <EyeOff size={13} />} Completed
                </button>
                <button
                  onClick={() => setShowTodo((v) => !v)}
                  className="toggle"
                  style={{ ...S.toggleBtn, ...(showTodo ? S.toggleOn : {}) }}
                >
                  {showTodo ? <Eye size={13} /> : <EyeOff size={13} />} Remaining
                </button>
              </div>
            </div>

            <div style={S.block}>
              <label style={S.blockLabel}>Region</label>
              <div style={S.selectWrap}>
                <select value={regionFilter} onChange={(e) => setRegionFilter(e.target.value)} style={S.select}>
                  <option value="all">All regions</option>
                  {Object.entries(MAP_REGIONS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
                <ChevronDown size={15} style={S.selectChev} />
              </div>
            </div>

            <button
              onClick={() => {
                setCompletion(null)
                setSlots(null)
                setDemo(false)
              }}
              style={S.resetBtn}
            >
              Load a different save
            </button>
          </aside>

          {/* Center: map */}
          <section style={S.mapCol}>
            <div style={S.searchWrap}>
              <Search size={15} style={S.searchIcon} />
              <input
                value={query}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
                placeholder="Search bosses, items, graces…"
                style={S.search}
              />
            </div>
            <MapView
              markers={markers}
              hovered={hovered}
              setHovered={setHovered}
              selected={selected}
              setSelected={setSelected}
            />
            <div style={S.legend}>
              <span style={S.legendItem}>
                <span style={{ ...S.legDot, background: '#d4a017', boxShadow: '0 0 6px #d4a017' }} />
                Completed
              </span>
              <span style={S.legendItem}>
                <span style={{ ...S.legDot, background: 'transparent', border: '2px solid #6b6259' }} />
                Remaining
              </span>
              <span style={S.legendItem}>{markers.length} shown</span>
            </div>
          </section>

          {/* Right: list */}
          <aside style={S.listCol}>
            <div style={S.listHead}>
              <MapPin size={14} /> {listItems.length} locations
            </div>
            <div style={S.listScroll}>
              {listItems.length === 0 && (
                <div style={S.empty}>
                  No locations match these filters. Try enabling more categories or clearing the search.
                </div>
              )}
              {listItems.map((m) => (
                <button
                  key={m.cat.key + m.id}
                  onMouseEnter={() => setHovered(m.cat.key + m.id)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => setSelected(m.cat.key + m.id)}
                  className="list-item"
                  style={{
                    ...S.listItem,
                    borderLeftColor: m.cat.color,
                    background:
                      hovered === m.cat.key + m.id || selected === m.cat.key + m.id ? '#26211b' : 'transparent',
                  }}
                >
                  <span
                    style={{
                      ...S.listDot,
                      background: m.done ? m.cat.color : 'transparent',
                      border: m.done ? 'none' : '2px solid #6b6259',
                      boxShadow: m.done ? `0 0 6px ${m.cat.color}` : 'none',
                    }}
                  />
                  <span style={S.listText}>
                    <span style={{ ...S.listName, color: m.done ? '#e8dcc4' : '#9a9085' }}>
                      {m.name}
                      {m.remembrance && <span style={S.tag}>Remembrance</span>}
                      {m.legendary && <span style={{ ...S.tag, background: '#3a2f44', color: '#c9a8e8' }}>Legendary</span>}
                    </span>
                    <span style={S.listMeta}>
                      {MAP_REGIONS[m.region]} · {m.cat.label}
                    </span>
                  </span>
                  <span style={{ ...S.listStatus, color: m.done ? m.cat.color : '#6b6259' }}>
                    {m.done ? '✓' : '—'}
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </main>
      )}

      <input
        ref={fileRef}
        type="file"
        accept=".sl2"
        style={{ display: 'none' }}
        onChange={(e: ChangeEvent<HTMLInputElement>) => {
          const f = e.target.files?.[0]
          if (f) handleFile(f)
        }}
      />
    </div>
  )
}
