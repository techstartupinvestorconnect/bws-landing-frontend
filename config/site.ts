export const SITE = {
  name: 'BlackWood Syndicate',
  brandName: 'BLACKWOOD SYNDICATE',
  tagline: 'Where Capital Finds Its Match',
  description:
    'BlackWood Syndicate removes the noise and makes the right introduction for founders and investors.',
  footerTagline:
    'Where Capital Finds Its Match. Removing the noise to engineer the right introductions.',
  copyrightYear: 2026,
  legalDisclaimer:
    'Not an offer to sell or solicit securities. Information shared through this platform is confidential and intended only for qualified parties.',
} as const;

export function getSiteTitle(pageTitle?: string): string {
  return pageTitle ? `${pageTitle} | ${SITE.name}` : `${SITE.name} | ${SITE.tagline}`;
}

export function getCopyrightNotice(): string {
  return `© ${SITE.copyrightYear} ${SITE.name}. All rights reserved.`;
}

export function brandLabel(suffix: string): string {
  return `${SITE.name} ${suffix}`;
}
