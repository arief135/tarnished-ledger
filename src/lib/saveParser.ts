import type { Slot } from '../types'

/* ---------- Save file parsing (BND4 + AES-128-CBC) ---------- */

const AES_KEY = new Uint8Array([
  0x01, 0x23, 0x45, 0x67, 0x89, 0xab, 0xcd, 0xef,
  0xfe, 0xdc, 0xba, 0x98, 0x76, 0x54, 0x32, 0x10,
])

interface Bnd4Entry {
  index: number
  size: number
  offset: number
}

export async function decryptUserData(
  slice: Uint8Array,
): Promise<Uint8Array | null> {
  // First 16 bytes are the IV, remainder is AES-128-CBC ciphertext.
  const iv = slice.slice(0, 16)
  const data = slice.slice(16)
  const key = await crypto.subtle.importKey(
    'raw',
    AES_KEY,
    { name: 'AES-CBC' },
    false,
    ['decrypt'],
  )
  try {
    const plain = await crypto.subtle.decrypt({ name: 'AES-CBC', iv }, key, data)
    return new Uint8Array(plain)
  } catch {
    // Padding may not validate cleanly; retry ignoring final block error by trimming.
    return null
  }
}

export function readBND4(buffer: ArrayBuffer): Bnd4Entry[] {
  const dv = new DataView(buffer)
  const magic = String.fromCharCode(
    dv.getUint8(0),
    dv.getUint8(1),
    dv.getUint8(2),
    dv.getUint8(3),
  )
  if (magic !== 'BND4')
    throw new Error('Not a BND4 archive — is this an ER0000.sl2 file?')
  // Entry count at 0x0C (little-endian uint32).
  const entryCount = dv.getUint32(0x0c, true)
  // Entry headers begin at 0x40. Each header is 0x20 bytes in ER's BND4 variant.
  const HEADER_START = 0x40
  const HEADER_SIZE = 0x20
  const entries: Bnd4Entry[] = []
  for (let i = 0; i < entryCount; i++) {
    const base = HEADER_START + i * HEADER_SIZE
    if (base + HEADER_SIZE > buffer.byteLength) break
    const size = Number(dv.getBigUint64(base + 0x08, true))
    const offset = Number(dv.getBigUint64(base + 0x10, true))
    if (offset <= 0 || size <= 0 || offset + size > buffer.byteLength) continue
    entries.push({ index: i, size, offset })
  }
  return entries
}

export async function parseSaveFile(buffer: ArrayBuffer): Promise<Slot[]> {
  const entries = readBND4(buffer)
  // First 10 entries are character slots; the 11th is the menu/profile summary.
  const slots: Slot[] = []
  for (let i = 0; i < Math.min(entries.length, 10); i++) {
    const e = entries[i]
    const enc = new Uint8Array(buffer, e.offset, e.size)
    const dec = await decryptUserData(enc)
    if (!dec) continue
    // A used slot has non-trivial content; empties decrypt to near-constant data.
    let nonZero = 0
    for (let j = 0; j < Math.min(dec.length, 4096); j++)
      if (dec[j] !== 0) nonZero++
    const used = nonZero > 256
    slots.push({ index: i, bytes: dec, used })
  }
  return slots
}
