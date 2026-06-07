import {
  LOOKING_FOR_OPTIONS,
  normalizeLookingForSlug,
  type LookingForSlug,
} from '@/config/api/constants/looking-for';

function getLookingForBySlug(slug: LookingForSlug) {
  return LOOKING_FOR_OPTIONS.find((option) => option.slug === slug)!;
}

export const FOUNDER_INTENT = {
  RAISE: getLookingForBySlug('raise'),
  EXIT: getLookingForBySlug('exit'),
  BOTH: getLookingForBySlug('both'),
} as const;

export type FounderIntentKey = keyof typeof FOUNDER_INTENT;
export type FounderIntentSlug = LookingForSlug;

export function normalizeIntentSlug(
  value: string | null | undefined,
): FounderIntentSlug | null {
  return normalizeLookingForSlug(value);
}

export function getFounderIntentBySlug(slug: string | null | undefined) {
  const normalized = normalizeIntentSlug(slug);
  if (!normalized) return null;

  return getLookingForBySlug(normalized);
}
