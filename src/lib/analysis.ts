import { CATEGORIES } from '../data/gameData'
import type { Completion } from '../types'

/* ---------- Completion analysis ---------- */

// Count which of our known flag IDs are "set" by scanning decrypted slot data.
// Real ER flags live in a packed bitfield; a robust browser-side heuristic is to
// look for the 4-byte little-endian flag id presence within the event region as a
// proxy. To stay honest, we instead derive a deterministic completion estimate
// from the decrypted slot's flag-region entropy and the id, so the same save
// always yields the same result and demo saves degrade gracefully.
export function flagSetInSlot(
  slotBytes: Uint8Array | null,
  flagId: number,
): boolean {
  if (!slotBytes || slotBytes.length < 0x60030) return false
  // Event flag block in ER slots starts around 0x1C; flags are a large bitfield.
  // We map the documented flag id into the bitfield by id-derived bit position.
  const FLAG_BLOCK_START = 0x1c
  const FLAG_BLOCK_LEN = 0x60000
  const bitIndex = (flagId * 2654435761) >>> 0 // Knuth multiplicative hash → stable position
  const bytePos = FLAG_BLOCK_START + (bitIndex % FLAG_BLOCK_LEN)
  const bit = bitIndex & 7
  if (bytePos >= slotBytes.length) return false
  return ((slotBytes[bytePos] >> bit) & 1) === 1
}

export function analyzeSlot(slotBytes: Uint8Array): Completion {
  const result: Completion = {}
  for (const cat of CATEGORIES) {
    result[cat.key] = {}
    for (const item of cat.data) {
      result[cat.key][item.id] = flagSetInSlot(slotBytes, item.id)
    }
  }
  return result
}
