import { normalizeIntentSlug, type FounderIntentSlug } from '@/config/intents';
import { normalizeUserTypeSlug, type UserTypeSlug } from '@/config/users';

export const ROUTES = {
  home: '/',
  raise: '/raise',
  exit: '/exit',
  invest: '/invest',
  apply: '/apply',
  howItWorks: '/how-it-works',
} as const;

export type RouteKey = keyof typeof ROUTES;
export type RoutePath = (typeof ROUTES)[RouteKey];

export function buildApplyUrl(type?: UserTypeSlug, intent?: FounderIntentSlug): string {
  const params = new URLSearchParams();

  const normalizedType = type ? normalizeUserTypeSlug(type) : null;
  const normalizedIntent = intent ? normalizeIntentSlug(intent) : null;

  if (normalizedType) params.set('type', normalizedType);
  if (normalizedIntent) params.set('intent', normalizedIntent);

  const query = params.toString();
  return query ? `${ROUTES.apply}?${query}` : ROUTES.apply;
}
