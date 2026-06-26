import { Sword, Sparkles, Skull, Flame, ScrollText } from 'lucide-react'
import type { Category, TrackedItem } from '../types'

/* ============================================================
   ELDEN RING SAVE TRACKER — Tarnished's Ledger
   Game data
   ============================================================ */

export const MAP_REGIONS: Record<string, string> = {
  limgrave: 'Limgrave',
  weeping: 'Weeping Peninsula',
  liurnia: 'Liurnia of the Lakes',
  caelid: 'Caelid',
  altus: 'Altus Plateau',
  mtgelmir: 'Mt. Gelmir',
  leyndell: 'Leyndell',
  mountaintops: 'Mountaintops of the Giants',
  snowfield: 'Consecrated Snowfield',
  underground: 'Underground',
  deeproot: 'Deeproot Depths',
  haligtree: "Miquella's Haligtree",
  farum: 'Farum Azula',
}

export const BOSSES: TrackedItem[] = [
  { id: 10000800, name: 'Grafted Scion', region: 'limgrave', mx: 0.07, my: 0.74, optional: true },
  { id: 10000850, name: 'Soldier of Godrick', region: 'limgrave', mx: 0.45, my: 0.62 },
  { id: 1041360800, name: 'Tree Sentinel', region: 'limgrave', mx: 0.46, my: 0.58, optional: true },
  { id: 30000800, name: 'Margit, the Fell Omen', region: 'limgrave', mx: 0.50, my: 0.50 },
  { id: 30000850, name: 'Godrick the Grafted', region: 'limgrave', mx: 0.50, my: 0.47, remembrance: true },
  { id: 35000800, name: 'Leonine Misbegotten', region: 'weeping', mx: 0.40, my: 0.78 },
  { id: 1042380800, name: 'Erdtree Avatar', region: 'weeping', mx: 0.44, my: 0.82, optional: true },
  { id: 14000800, name: 'Red Wolf of Radagon', region: 'liurnia', mx: 0.33, my: 0.40 },
  { id: 14000850, name: 'Rennala, Queen of the Full Moon', region: 'liurnia', mx: 0.33, my: 0.39, remembrance: true },
  { id: 1051540800, name: 'Royal Knight Loretta', region: 'liurnia', mx: 0.28, my: 0.30, optional: true },
  { id: 1050560800, name: 'Magma Wyrm Makar', region: 'liurnia', mx: 0.36, my: 0.25, optional: true },
  { id: 31000800, name: 'Godfrey (Golden Shade)', region: 'leyndell', mx: 0.62, my: 0.38 },
  { id: 31000850, name: 'Morgott, the Omen King', region: 'leyndell', mx: 0.62, my: 0.36, remembrance: true },
  { id: 16000800, name: 'Godskin Noble', region: 'mtgelmir', mx: 0.52, my: 0.22, optional: true },
  { id: 16000850, name: 'Rykard, Lord of Blasphemy', region: 'mtgelmir', mx: 0.50, my: 0.18, remembrance: true },
  { id: 3200800, name: 'Starscourge Radahn', region: 'caelid', mx: 0.82, my: 0.62, remembrance: true },
  { id: 39200800, name: 'Decaying Ekzykes', region: 'caelid', mx: 0.74, my: 0.52, optional: true },
  { id: 12010800, name: 'Godskin Apostle', region: 'caelid', mx: 0.86, my: 0.46, optional: true },
  { id: 12020830, name: 'Mohg, the Omen', region: 'underground', mx: 0.55, my: 0.70, optional: true },
  { id: 12020800, name: 'Valiant Gargoyle', region: 'deeproot', mx: 0.58, my: 0.74, optional: true },
  { id: 12030800, name: 'Lichdragon Fortissax', region: 'deeproot', mx: 0.57, my: 0.77, optional: true, remembrance: true },
  { id: 1252380800, name: 'Astel, Naturalborn of the Void', region: 'underground', mx: 0.40, my: 0.80, optional: true, remembrance: true },
  { id: 18000800, name: 'Commander Niall', region: 'mountaintops', mx: 0.66, my: 0.14, optional: true },
  { id: 1252520800, name: 'Fire Giant', region: 'mountaintops', mx: 0.72, my: 0.12, remembrance: true },
  { id: 9130, name: 'Godskin Duo', region: 'farum', mx: 0.80, my: 0.20, optional: true },
  { id: 13000800, name: 'Maliketh, the Black Blade', region: 'farum', mx: 0.82, my: 0.16, remembrance: true },
  { id: 13000850, name: 'Godfrey / Hoarah Loux', region: 'leyndell', mx: 0.62, my: 0.34, remembrance: true },
  { id: 11050800, name: 'Loretta, Knight of the Haligtree', region: 'haligtree', mx: 0.18, my: 0.10, optional: true },
  { id: 11050850, name: 'Malenia, Blade of Miquella', region: 'haligtree', mx: 0.16, my: 0.08, optional: true, remembrance: true },
  { id: 15000800, name: 'Elden Beast', region: 'leyndell', mx: 0.62, my: 0.32, remembrance: true },
]

export const GRACES: TrackedItem[] = [
  { id: 76300, name: 'The First Step', region: 'limgrave', mx: 0.44, my: 0.66 },
  { id: 76301, name: 'Church of Elleh', region: 'limgrave', mx: 0.46, my: 0.60 },
  { id: 76302, name: 'Gatefront', region: 'limgrave', mx: 0.45, my: 0.62 },
  { id: 76320, name: 'Stormveil Main Gate', region: 'limgrave', mx: 0.50, my: 0.49 },
  { id: 76500, name: 'Church of Pilgrimage', region: 'weeping', mx: 0.42, my: 0.76 },
  { id: 76600, name: 'Lake-Facing Cliffs', region: 'liurnia', mx: 0.38, my: 0.44 },
  { id: 76610, name: 'Academy Gate Town', region: 'liurnia', mx: 0.34, my: 0.41 },
  { id: 76700, name: 'Smoldering Church', region: 'caelid', mx: 0.70, my: 0.56 },
  { id: 76800, name: 'Altus Plateau', region: 'altus', mx: 0.56, my: 0.40 },
  { id: 76900, name: 'Capital Outskirts', region: 'leyndell', mx: 0.60, my: 0.40 },
  { id: 77000, name: 'Mountaintops', region: 'mountaintops', mx: 0.70, my: 0.16 },
  { id: 77100, name: 'Snowfield', region: 'snowfield', mx: 0.60, my: 0.08 },
]

export const WEAPONS: TrackedItem[] = [
  { id: 60140, name: 'Grafted Blade Greatsword', region: 'weeping', mx: 0.40, my: 0.86, legendary: true },
  { id: 60150, name: 'Sword of Night and Flame', region: 'liurnia', mx: 0.30, my: 0.34, legendary: true },
  { id: 60160, name: 'Bolt of Gransax', region: 'leyndell', mx: 0.62, my: 0.40, legendary: true },
  { id: 60190, name: 'Dark Moon Greatsword', region: 'liurnia', mx: 0.24, my: 0.20, legendary: true },
  { id: 60200, name: 'Ruins Greatsword', region: 'caelid', mx: 0.78, my: 0.50, legendary: true },
  { id: 60220, name: 'Golden Order Greatsword', region: 'snowfield', mx: 0.58, my: 0.06, legendary: true },
  { id: 60230, name: "Bloodhound's Fang", region: 'limgrave', mx: 0.42, my: 0.70 },
  { id: 60240, name: 'Moonveil', region: 'caelid', mx: 0.66, my: 0.58 },
  { id: 60250, name: 'Rivers of Blood', region: 'snowfield', mx: 0.62, my: 0.10 },
  { id: 60260, name: 'Blasphemous Blade', region: 'mtgelmir', mx: 0.50, my: 0.18, remembrance: true },
]

export const INCANTATIONS: TrackedItem[] = [
  { id: 50140, name: 'Flame, Grant Me Strength', region: 'caelid', mx: 0.74, my: 0.54 },
  { id: 50150, name: 'Black Flame', region: 'underground', mx: 0.50, my: 0.72 },
  { id: 50160, name: 'Golden Vow', region: 'mtgelmir', mx: 0.48, my: 0.24 },
  { id: 50190, name: 'Elden Stars', region: 'haligtree', mx: 0.16, my: 0.06, legendary: true },
  { id: 50200, name: 'Rotten Breath', region: 'caelid', mx: 0.76, my: 0.50 },
  { id: 50220, name: 'Lightning Spear', region: 'mountaintops', mx: 0.70, my: 0.14 },
]

export const SORCERIES: TrackedItem[] = [
  { id: 40140, name: 'Glintstone Pebble', region: 'liurnia', mx: 0.34, my: 0.40 },
  { id: 40150, name: 'Comet Azur', region: 'mtgelmir', mx: 0.52, my: 0.20 },
  { id: 40170, name: "Rennala's Full Moon", region: 'liurnia', mx: 0.33, my: 0.39, remembrance: true },
  { id: 40180, name: "Ranni's Dark Moon", region: 'snowfield', mx: 0.56, my: 0.05, legendary: true },
  { id: 40190, name: 'Founding Rain of Stars', region: 'altus', mx: 0.58, my: 0.38, legendary: true },
]

export const CATEGORIES: Category[] = [
  { key: 'bosses', label: 'Bosses', data: BOSSES, color: '#c0392b', Icon: Skull },
  { key: 'graces', label: 'Sites of Grace', data: GRACES, color: '#d4a017', Icon: Sparkles },
  { key: 'weapons', label: 'Weapons', data: WEAPONS, color: '#6f9fc0', Icon: Sword },
  { key: 'incantations', label: 'Incantations', data: INCANTATIONS, color: '#9d7bbf', Icon: Flame },
  { key: 'sorceries', label: 'Sorceries', data: SORCERIES, color: '#46a0c9', Icon: ScrollText },
]
