export const LOOKING_FOR_OPTIONS = [
  {
    id: 1,
    slug: 'raise',
    label: 'RAISE CAPITAL',
    code: 'RAISE_CAPITAL',
  },
  {
    id: 2,
    slug: 'exit',
    label: 'EXPLORE AN EXIT',
    code: 'EXPLORE_EXIT',
  },
  {
    id: 3,
    slug: 'both',
    label: 'BOTH',
    code: 'RAISE_CAPITAL_and_EXPLORE_EXIT',
  },
] as const;

export type LookingForSlug = (typeof LOOKING_FOR_OPTIONS)[number]['slug'];

export const LOOKING_FOR_IDS = {
  raise: LOOKING_FOR_OPTIONS[0].id,
  exit: LOOKING_FOR_OPTIONS[1].id,
  both: LOOKING_FOR_OPTIONS[2].id,
} as const;

export function getLookingForOptionBySlug(slug: string) {
  return LOOKING_FOR_OPTIONS.find((option) => option.slug === slug) ?? null;
}

export function getLookingForIdBySlug(slug: string): number | null {
  return getLookingForOptionBySlug(slug)?.id ?? null;
}

/** @deprecated Use getLookingForIdBySlug */
export const getLookingForIdByIntentSlug = getLookingForIdBySlug;

export function normalizeLookingForSlug(
  value: string | null | undefined,
): LookingForSlug | null {
  if (!value) return null;

  const normalized = value.trim().toLowerCase();
  return getLookingForOptionBySlug(normalized)?.slug ?? null;
}

export function isFounderIntentSlug(slug: string): slug is LookingForSlug {
  return normalizeLookingForSlug(slug) !== null;
}
