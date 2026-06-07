export const INSTITUTION_TYPE_IDS = {
  startup: 1,
  angel: 2,
  familyOffice: 3,
  microVc: 4,
  institutional: 5,
  strategicAcquirer: 6,
  other: 7,
} as const;

export const INSTITUTION_TYPE_OPTIONS = [
  {
    id: INSTITUTION_TYPE_IDS.startup,
    slug: 'startup',
    label: 'Startup',
    code: 'STARTUP',
    roleId: 1,
  },
  {
    id: INSTITUTION_TYPE_IDS.angel,
    slug: 'angel',
    label: 'Angel',
    code: 'ANGEL',
    roleId: 2,
  },
  {
    id: INSTITUTION_TYPE_IDS.familyOffice,
    slug: 'family-office',
    label: 'Family Office',
    code: 'FAMILY_OFFICE',
    roleId: 2,
  },
  {
    id: INSTITUTION_TYPE_IDS.microVc,
    slug: 'micro-vc',
    label: 'Micro VC',
    code: 'MICRO_VC',
    roleId: 2,
  },
  {
    id: INSTITUTION_TYPE_IDS.institutional,
    slug: 'institutional',
    label: 'Institutional',
    code: 'INSTITUTIONAL',
    roleId: 2,
  },
  {
    id: INSTITUTION_TYPE_IDS.strategicAcquirer,
    slug: 'strategic',
    label: 'Strategic Acquirer',
    code: 'STRATEGIC_ACQUIRER',
    roleId: 2,
  },
  {
    id: INSTITUTION_TYPE_IDS.other,
    slug: 'other',
    label: 'Other',
    code: 'OTHER',
    roleId: 2,
  },
] as const;

export const INVESTOR_TYPE_OPTIONS = INSTITUTION_TYPE_OPTIONS.filter(
  (option) => option.roleId === 2,
);

export const FOUNDER_INSTITUTION_TYPE_ID = INSTITUTION_TYPE_IDS.startup;

export type InvestorTypeSlug = (typeof INVESTOR_TYPE_OPTIONS)[number]['slug'];

export function getInstitutionTypeOptionBySlug(slug: string) {
  return INSTITUTION_TYPE_OPTIONS.find((option) => option.slug === slug) ?? null;
}

export function getInvestorTypeOptionBySlug(slug: string) {
  return INVESTOR_TYPE_OPTIONS.find((option) => option.slug === slug) ?? null;
}

export function getInstitutionTypeIdBySlug(slug: string): number | null {
  return getInstitutionTypeOptionBySlug(slug)?.id ?? null;
}

export function isOtherInvestorTypeSlug(slug: string): boolean {
  return getInvestorTypeOptionBySlug(slug)?.code === 'OTHER';
}
