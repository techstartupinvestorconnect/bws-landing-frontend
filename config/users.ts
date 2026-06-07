export const USER_TYPE = {
  FOUNDER: {
    id: 'founder',
    slug: 'founder',
    label: 'Founder',
    plural: 'Founders',
    tabKey: 'FOUNDER',
    eyebrow: 'For Founders',
    eyebrowRaising: 'For Founders — Raising',
    eyebrowExiting: 'For Founders — Exiting',
    eyebrowSelling: 'For Founders — Selling',
    applyCta: 'Apply as a Founder',
    identityCta: "I'm a Founder",
    raisingCta: "I'm Raising",
    sellingCta: "I'm Selling",
  },
  INVESTOR: {
    id: 'investor',
    slug: 'investor',
    label: 'Investor',
    plural: 'Investors',
    tabKey: 'INVESTOR',
    eyebrow: 'For Investors',
    applyCta: 'Apply as an Investor',
    identityCta: "I'm an Investor",
    investingCta: "I'm Investing",
    networkAccessCta: 'Apply for Network Access',
  },
} as const;

export type UserTypeKey = keyof typeof USER_TYPE;
export type UserTypeSlug = (typeof USER_TYPE)[UserTypeKey]['slug'];
export type UserTab = (typeof USER_TYPE)[UserTypeKey]['tabKey'];

export const USER_TABS = [USER_TYPE.FOUNDER.tabKey, USER_TYPE.INVESTOR.tabKey] as const;

export function normalizeUserTypeSlug(value: string | null | undefined): UserTypeSlug | null {
  if (!value) return null;

  const normalized = value.trim().toLowerCase();

  if (normalized === USER_TYPE.INVESTOR.slug) return USER_TYPE.INVESTOR.slug;
  if (normalized === USER_TYPE.FOUNDER.slug) return USER_TYPE.FOUNDER.slug;

  return null;
}

export function getUserTypeBySlug(slug: string | null | undefined) {
  const normalized = normalizeUserTypeSlug(slug);
  return normalized === USER_TYPE.INVESTOR.slug ? USER_TYPE.INVESTOR : USER_TYPE.FOUNDER;
}

export function getUserTypeByTabKey(tabKey: UserTab) {
  return tabKey === USER_TYPE.INVESTOR.tabKey ? USER_TYPE.INVESTOR : USER_TYPE.FOUNDER;
}

export function parseUserTabFromSlug(slug: string | null | undefined): UserTab {
  return getUserTypeBySlug(slug).tabKey;
}

export function userTabToSlug(tabKey: UserTab): UserTypeSlug {
  return getUserTypeByTabKey(tabKey).slug;
}
