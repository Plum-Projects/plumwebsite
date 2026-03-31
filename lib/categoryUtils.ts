import type { BbbResource } from './bbb';

export interface Category {
  id: string;
  labelKey: string;
  emoji: string;
  color: string;
  keywords: string[];
}

/**
 * Game-platform categories.
 * Keywords matched against title + tag_line (lowercase) — first match wins.
 */
export const CATEGORIES: Category[] = [
  {
    id: 'minecraft',
    labelKey: 'cat_minecraft',
    emoji: '⛏️',
    color: 'rgba(34,197,94,0.18)',
    keywords: [
      'minecraft', 'bukkit', 'spigot', 'paper', 'purpur', 'folia',
      'velocity', 'bungeecord', 'waterfall', 'fabric', 'forge',
      'java edition', 'java plugin',
    ],
  },
  {
    id: 'bedrock',
    labelKey: 'cat_bedrock',
    emoji: '📦',
    color: 'rgba(251,191,36,0.18)',
    keywords: [
      'bedrock', 'pocketmine', 'pmmp', 'nukkit', 'mcpe',
      'bedrock edition', 'geyser',
    ],
  },
  {
    id: 'hytale',
    labelKey: 'cat_hytale',
    emoji: '🟣',
    color: 'rgba(139,92,246,0.22)',
    keywords: ['hytale'],
  },
  {
    id: 'minestom',
    labelKey: 'cat_minestom',
    emoji: '⚡',
    color: 'rgba(6,182,212,0.18)',
    keywords: ['minestom', 'minestom-ce'],
  },
];

export const CATEGORY_OTHER: Category = {
  id: 'other',
  labelKey: 'cat_other',
  emoji: '🔌',
  color: 'rgba(109,40,217,0.18)',
  keywords: [],
};

/** Returns the matched Category for a resource (falls back to CATEGORY_OTHER). */
export function detectCategory(resource: BbbResource): Category {
  const haystack = `${resource.title} ${resource.tag_line}`.toLowerCase();
  for (const cat of CATEGORIES) {
    if (cat.keywords.some((kw) => haystack.includes(kw))) {
      return cat;
    }
  }
  return CATEGORY_OTHER;
}

/** Group resources by detected category. */
export function groupByCategory(
  resources: BbbResource[]
): Map<Category, BbbResource[]> {
  const map = new Map<Category, BbbResource[]>();
  for (const res of resources) {
    const cat = detectCategory(res);
    if (!map.has(cat)) map.set(cat, []);
    map.get(cat)!.push(res);
  }
  return map;
}

/** Returns unique categories present in a resource list. */
export function getUsedCategories(resources: BbbResource[]): Category[] {
  const seen = new Set<string>();
  const cats: Category[] = [];
  for (const r of resources) {
    const c = detectCategory(r);
    if (!seen.has(c.id)) { seen.add(c.id); cats.push(c); }
  }
  return cats;
}
