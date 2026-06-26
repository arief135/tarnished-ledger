import type { LucideIcon } from 'lucide-react'

export type RegionKey = string // keys of MAP_REGIONS

export interface TrackedItem {
  id: number
  name: string
  region: RegionKey
  mx: number
  my: number
  optional?: boolean
  remembrance?: boolean
  legendary?: boolean
}

export type CategoryKey =
  | 'bosses'
  | 'graces'
  | 'weapons'
  | 'incantations'
  | 'sorceries'

export interface Category {
  key: CategoryKey
  label: string
  data: TrackedItem[]
  color: string
  Icon: LucideIcon
}

export interface Slot {
  index: number
  bytes: Uint8Array
  used: boolean
}

export type Completion = Record<string, Record<number, boolean>>

export interface Stats {
  per: Record<string, { done: number; total: number }>
  totalDone: number
  totalAll: number
  pct: number
}

export interface Marker extends TrackedItem {
  cat: Category
  done: boolean
}
