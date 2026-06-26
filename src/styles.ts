import type { CSSProperties } from 'react'

/* ---------- Styles ---------- */
export const ACCENT = '#d4a017'

export const S: Record<string, CSSProperties> = {
  root: { minHeight: '100vh', background: '#14110c', color: '#e8dcc4', fontFamily: "'Inter',system-ui,sans-serif" },
  header: { borderBottom: '1px solid #2c2418', background: '#17130d', position: 'sticky', top: 0, zIndex: 50 },
  headInner: { maxWidth: 1400, margin: '0 auto', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  eyebrow: { fontSize: 10, letterSpacing: '0.28em', color: ACCENT, fontWeight: 600 },
  title: { fontFamily: "'Cinzel',serif", fontSize: 24, fontWeight: 600, margin: '3px 0 0', letterSpacing: '0.02em', color: '#f0e6d0' },
  headRight: { display: 'flex', alignItems: 'center', gap: 16 },
  headPct: { textAlign: 'right', display: 'flex', flexDirection: 'column' },
  headPctNum: { fontFamily: "'Cinzel',serif", fontSize: 26, color: ACCENT, lineHeight: 1 },
  headPctLbl: { fontSize: 10, letterSpacing: '0.2em', color: '#8a8175', textTransform: 'uppercase' },

  landing: { maxWidth: 680, margin: '0 auto', padding: '56px 24px 80px', display: 'flex', flexDirection: 'column', gap: 22 },
  dropZone: { position: 'relative', border: '2px dashed', borderRadius: 14, padding: '54px 32px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, transition: 'all .2s', overflow: 'hidden' },
  dropGlow: { position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 30%, rgba(212,160,23,.07), transparent 60%)', pointerEvents: 'none' },
  dropTitle: { fontFamily: "'Cinzel',serif", fontSize: 20, margin: 0, color: '#f0e6d0', fontWeight: 500 },
  dropSub: { margin: 0, color: '#9a9085', fontSize: 14 },
  code: { background: '#0d0b08', padding: '2px 8px', borderRadius: 5, color: ACCENT, fontSize: 15, fontFamily: 'ui-monospace,monospace' },
  codeSm: { background: '#0d0b08', padding: '3px 7px', borderRadius: 4, color: '#bfae8a', fontSize: 11, fontFamily: 'ui-monospace,monospace', wordBreak: 'break-all' },
  linkBtn: { background: 'none', border: 'none', color: ACCENT, cursor: 'pointer', textDecoration: 'underline', font: 'inherit', padding: 0 },
  parsing: { color: ACCENT, fontSize: 13, marginTop: 6 },
  errorBox: { display: 'flex', gap: 8, alignItems: 'center', color: '#e0857a', fontSize: 13, marginTop: 8, background: '#2a1715', padding: '8px 12px', borderRadius: 8 },
  privacy: { fontSize: 13, lineHeight: 1.6, color: '#b8ac99', background: '#1a1611', border: '1px solid #2c2418', borderRadius: 10, padding: '14px 16px' },
  where: { background: '#1a1611', border: '1px solid #2c2418', borderRadius: 10, padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 9 },
  whereTitle: { fontFamily: "'Cinzel',serif", fontSize: 14, color: '#f0e6d0' },
  wherePath: { display: 'flex', gap: 10, alignItems: 'center', fontSize: 12, flexWrap: 'wrap' },
  os: { color: ACCENT, fontWeight: 600, minWidth: 74, fontSize: 11, letterSpacing: '0.05em' },
  demoBtn: { alignSelf: 'center', background: 'none', border: '1px solid #3a332b', color: '#b8ac99', padding: '10px 20px', borderRadius: 8, cursor: 'pointer', fontSize: 13, transition: 'all .15s' },

  main: { maxWidth: 1400, margin: '0 auto', padding: '20px 24px', display: 'grid', gridTemplateColumns: '248px 1fr 300px', gap: 18, alignItems: 'start' },
  sidebar: { display: 'flex', flexDirection: 'column', gap: 16, position: 'sticky', top: 84 },
  demoBanner: { display: 'flex', gap: 7, alignItems: 'center', fontSize: 11.5, color: '#d4a017', background: '#221c10', padding: '8px 11px', borderRadius: 8, lineHeight: 1.4 },
  block: { background: '#1a1611', border: '1px solid #2c2418', borderRadius: 10, padding: '13px 14px' },
  blockLabel: { display: 'flex', alignItems: 'center', fontSize: 10.5, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8a8175', fontWeight: 600, marginBottom: 10 },
  overallRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' },
  overallCount: { fontSize: 12, color: '#b8ac99', fontFamily: 'ui-monospace,monospace' },
  selectWrap: { position: 'relative' },
  select: { width: '100%', appearance: 'none', background: '#0d0b08', border: '1px solid #3a332b', borderRadius: 7, color: '#e8dcc4', padding: '8px 30px 8px 10px', fontSize: 13, cursor: 'pointer' },
  selectChev: { position: 'absolute', right: 9, top: 9, color: '#8a8175', pointerEvents: 'none' },
  catRow: { width: '100%', display: 'flex', alignItems: 'center', gap: 9, background: 'none', border: 'none', padding: '7px 4px', cursor: 'pointer', borderRadius: 6, transition: 'opacity .15s, background .15s', color: 'inherit' },
  catDot: { width: 7, height: 7, borderRadius: '50%', flexShrink: 0 },
  catName: { flex: 1, textAlign: 'left', fontSize: 13, color: '#d8cdb8' },
  catCount: { fontSize: 11.5, color: '#8a8175', fontFamily: 'ui-monospace,monospace' },
  toggleRow: { display: 'flex', flexDirection: 'column', gap: 7 },
  toggleBtn: { display: 'flex', alignItems: 'center', gap: 7, background: '#0d0b08', border: '1px solid #3a332b', color: '#8a8175', padding: '8px 10px', borderRadius: 7, cursor: 'pointer', fontSize: 12.5, transition: 'all .15s' },
  toggleOn: { color: '#e8dcc4', borderColor: '#5a5040', background: '#211c15' },
  resetBtn: { background: 'none', border: '1px solid #3a332b', color: '#9a9085', padding: '9px', borderRadius: 8, cursor: 'pointer', fontSize: 12.5, transition: 'all .15s' },

  mapCol: { display: 'flex', flexDirection: 'column', gap: 11 },
  searchWrap: { position: 'relative' },
  searchIcon: { position: 'absolute', left: 12, top: 11, color: '#6b6259' },
  search: { width: '100%', background: '#1a1611', border: '1px solid #2c2418', borderRadius: 9, color: '#e8dcc4', padding: '10px 12px 10px 36px', fontSize: 13.5, outline: 'none' },
  mapBox: { position: 'relative', width: '100%', aspectRatio: '1 / 1', borderRadius: 12, overflow: 'hidden', border: '1px solid #2c2418', background: '#14110c' },
  mapSvg: { position: 'absolute', inset: 0, width: '100%', height: '100%' },
  marker: { position: 'absolute', transform: 'translate(-50%,-50%)', borderRadius: '50%', cursor: 'pointer', padding: 0, transition: 'width .12s, height .12s, box-shadow .12s' },
  tooltip: { position: 'absolute', bottom: '150%', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 8, alignItems: 'flex-start', background: '#0d0b08', border: '1px solid #3a332b', borderRadius: 8, padding: '8px 11px', width: 'max-content', maxWidth: 230, boxShadow: '0 8px 24px rgba(0,0,0,.6)', pointerEvents: 'none', zIndex: 40 },
  tipDot: { width: 8, height: 8, borderRadius: '50%', marginTop: 3, flexShrink: 0 },
  tipName: { display: 'block', fontSize: 13, color: '#f0e6d0', fontWeight: 500, lineHeight: 1.3 },
  tipMeta: { display: 'block', fontSize: 10.5, color: '#8a8175', marginTop: 2 },
  legend: { display: 'flex', gap: 18, alignItems: 'center', fontSize: 11.5, color: '#9a9085' },
  legendItem: { display: 'flex', alignItems: 'center', gap: 7 },
  legDot: { width: 11, height: 11, borderRadius: '50%', display: 'inline-block' },

  listCol: { background: '#1a1611', border: '1px solid #2c2418', borderRadius: 12, overflow: 'hidden', position: 'sticky', top: 84, display: 'flex', flexDirection: 'column', maxHeight: 'calc(100vh - 110px)' },
  listHead: { display: 'flex', alignItems: 'center', gap: 8, padding: '13px 15px', borderBottom: '1px solid #2c2418', fontSize: 12.5, color: '#b8ac99', letterSpacing: '0.04em', fontWeight: 600 },
  listScroll: { overflowY: 'auto', flex: 1 },
  empty: { padding: '28px 18px', color: '#6b6259', fontSize: 12.5, textAlign: 'center', lineHeight: 1.6 },
  listItem: { width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '10px 13px', background: 'none', borderLeft: '3px solid', borderTop: 'none', borderRight: 'none', borderBottom: '1px solid #221c14', cursor: 'pointer', textAlign: 'left', transition: 'background .12s' },
  listDot: { width: 10, height: 10, borderRadius: '50%', flexShrink: 0 },
  listText: { flex: 1, minWidth: 0 },
  listName: { display: 'block', fontSize: 13, fontWeight: 500, lineHeight: 1.3 },
  listMeta: { display: 'block', fontSize: 10.5, color: '#6b6259', marginTop: 2 },
  listStatus: { fontSize: 14, fontFamily: 'ui-monospace,monospace', flexShrink: 0 },
  tag: { fontSize: 8.5, letterSpacing: '0.08em', textTransform: 'uppercase', background: '#3a2d12', color: ACCENT, padding: '1px 5px', borderRadius: 3, marginLeft: 6, verticalAlign: 'middle', fontWeight: 600 },

  barTrack: { position: 'relative', height: 18, background: '#0d0b08', borderRadius: 9, overflow: 'hidden' },
  barFill: { position: 'absolute', left: 0, top: 0, bottom: 0, borderRadius: 9, transition: 'width .4s' },
  barPct: { position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', fontSize: 10.5, color: '#14110c', fontWeight: 700 },
}

export const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600&family=Inter:wght@400;500;600&display=swap');
* { box-sizing: border-box; }
body { margin: 0; }
::-webkit-scrollbar { width: 9px; }
::-webkit-scrollbar-track { background: #14110c; }
::-webkit-scrollbar-thumb { background: #3a332b; border-radius: 5px; }
.cat-row:hover { background: #211c15 !important; }
.toggle:hover { border-color: #5a5040 !important; }
.list-item:focus-visible, .marker:focus-visible, .toggle:focus-visible { outline: 2px solid #d4a017; outline-offset: 2px; }
button:focus:not(:focus-visible) { outline: none; }
@media (max-width: 1024px) {
  main { grid-template-columns: 1fr !important; }
  aside { position: static !important; max-height: none !important; }
}
@media (prefers-reduced-motion: reduce) {
  * { transition: none !important; }
}
`
