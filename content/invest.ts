import { COPY } from '@/config/copy';
import { buildApplyUrl } from '@/config/routes';
import { USER_TYPE } from '@/config/users';
import type {
  CriteriaTier,
  DualParagraph,
  NumberedInsight,
  PageCtaContent,
  PageHeroContent,
  SectionIntro,
} from '@/types/content';

export interface InvestPageContent {
  hero: PageHeroContent;
  problem: SectionIntro & {
    paragraphs: DualParagraph;
    insights: readonly NumberedInsight[];
  };
  parameters: SectionIntro & {
    description: string;
    tiers: readonly CriteriaTier[];
  };
  cta: PageCtaContent;
}

const applyInvestorUrl = buildApplyUrl(USER_TYPE.INVESTOR.slug);

export const investContent = {
  hero: {
    eyebrow: USER_TYPE.INVESTOR.eyebrow,
    headline: {
      beforeEmphasis: 'Curated deal flow.',
      emphasis: 'Not more noise.',
      afterEmphasis: '',
      lineBreakBeforeEmphasis: true,
    },
    description: COPY.investPageIntro,
    cta: {
      label: USER_TYPE.INVESTOR.networkAccessCta,
      href: applyInvestorUrl,
    },
    footnote: 'Access is gated. Every investor application is reviewed before network admission.',
  },
  problem: {
    label: 'The Cost of Unvetted Deal Flow',
    headline: {
      beforeEmphasis: 'Your most valuable asset',
      emphasis: 'is your time.',
      afterEmphasis: '',
    },
    paragraphs: {
      primary:
        'The average active investor receives hundreds of inbound pitches annually. The majority are misaligned — wrong stage, wrong sector, wrong geography, or simply not investment-ready.',
      secondary:
        'Open platforms democratize access but commoditize quality. The result is a race to the bottom where volume replaces signal.',
    },
    insights: [
      {
        id: 'volume-over-signal',
        num: '01',
        title: 'Too many pitches, too little signal',
        text: "Most platforms optimize for volume. They send you everything and let you sort it. That's not a service — that's a second job.",
      },
      {
        id: 'no-diligence',
        num: '02',
        title: 'No one is doing the diligence work upfront',
        text: 'By the time most deals reach an investor, nothing is verified. Revenue is unaudited. Cap tables are messy. You absorb the diligence burden.',
      },
      {
        id: 'misaligned-intros',
        num: '03',
        title: 'Misaligned intros damage relationships',
        text: "When an intermediary sends you a deal that doesn't match your mandate, it signals they don't actually understand what you're looking for.",
      },
    ],
  },
  parameters: {
    label: 'Investor Parameters',
    headline: {
      beforeEmphasis: COPY.whoBrandWorksWith,
      emphasis: 'works with.',
      afterEmphasis: '',
    },
    centered: true,
    description:
      'Our network is intentionally curated on both sides. We work with investors who are serious about deploying capital and who value quality introductions over volume access.',
    tiers: [
      {
        id: 'angels',
        title: 'Angel Investors & Syndicates',
        bullets: [
          'Active angels writing $25K – $500K checks',
          'Syndicate leads with access to co-investment networks',
          'Sector-specific focus preferred',
        ],
      },
      {
        id: 'family-offices',
        title: 'Family Offices',
        bullets: [
          'Single and multi-family offices with direct mandates',
          'Interest in technology, fintech, or growth-stage',
          'Open to minority stakes and full acquisitions',
        ],
      },
      {
        id: 'micro-vc',
        title: 'Micro-VCs & Institutional Funds',
        bullets: [
          'Emerging and established fund managers',
          'Pre-seed through Series A focus',
          'Must have active deployment capacity',
        ],
      },
      {
        id: 'strategic-acquirers',
        title: 'Corporate Strategic Acquirers',
        bullets: [
          'Corporate development teams with active mandates',
          'Sector-specific buyers looking for bolt-on assets',
          'Capacity for full acquisitions',
        ],
      },
    ],
  },
  cta: {
    headline: {
      beforeEmphasis: 'Ready for deal flow',
      emphasis: 'that respects your time?',
      afterEmphasis: '',
    },
    description: 'Network access is gated. Applications are reviewed personally.',
    cta: {
      label: USER_TYPE.INVESTOR.networkAccessCta,
      href: applyInvestorUrl,
    },
    footnote: 'Accredited investors, family offices, and institutional capital only.',
  },
} as const satisfies InvestPageContent;
