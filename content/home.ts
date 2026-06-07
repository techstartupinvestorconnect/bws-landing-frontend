import { buildApplyUrl, ROUTES } from '@/config/routes';
import { COPY } from '@/config/copy';
import { USER_TYPE } from '@/config/users';
import type {
  ActionItem,
  AudienceCard,
  BulletCard,
  CtaButton,
  EdgeItem,
  EmphasisHeadline,
  ProcessStep,
  SectionIntro,
  StatItem,
} from '@/types/content';

export interface HomePageContent {
  hero: {
    badge: string;
    headline: EmphasisHeadline;
    description: string;
    descriptionHighlight: string;
    actions: readonly ActionItem[];
    footnote: string;
  };
  problem: SectionIntro & {
    cards: readonly BulletCard[];
  };
  howItWorks: SectionIntro & {
    steps: readonly ProcessStep[];
  };
  edge: {
    label: string;
    quote: string;
    items: readonly EdgeItem[];
  };
  audience: SectionIntro & {
    cards: readonly AudienceCard[];
  };
  pricing: SectionIntro & {
    stats: readonly StatItem[];
  };
  foundingCohort: {
    badge: string;
    headline: EmphasisHeadline;
    description: string;
    actions: readonly CtaButton[];
    footnote: string;
  };
}

export const homeContent = {
  hero: {
    badge: 'Now Accepting Applications',
    headline: {
      beforeEmphasis: 'Where',
      emphasis: 'Capital',
      afterEmphasis: 'Finds Its Match.',
      lineBreakAfterEmphasis: true,
    },
    description: COPY.heroIntro,
    descriptionHighlight:
      'No cold outreach. No public listings. No bulk emails. Just the right people, at the right time.',
    actions: [
      { label: USER_TYPE.FOUNDER.raisingCta, href: ROUTES.raise },
      { label: USER_TYPE.FOUNDER.sellingCta, href: ROUTES.exit },
      { label: USER_TYPE.INVESTOR.investingCta, href: ROUTES.invest },
    ],
    footnote: COPY.applicationReviewNote,
  },
  problem: {
    label: 'The Problem We Solve',
    headline: {
      beforeEmphasis: 'Two sides of the same',
      emphasis: 'broken market.',
      afterEmphasis: '',
    },
    description:
      "Private capital markets are fundamentally inefficient. Founders can't find the right investors. Investors drown in unqualified deal flow. And when a founder is ready to sell, they're handed to a generalist broker who doesn't understand what they built.\n\nWe're building the infrastructure to fix this — for founders raising, founders exiting, and investors who value signal over noise.",
    cards: [
      {
        id: 'founders-raising',
        eyebrow: USER_TYPE.FOUNDER.eyebrowRaising,
        headline: 'Great companies die waiting for the right capital.',
        description:
          "Most founders spend more time fundraising than building. The problem isn't a shortage of investors — it's a shortage of the right ones, at the right stage, with the right thesis.",
        bullets: [
          'No structured way to reach serious, vetted investors',
          'Cold outreach is noisy, slow, and undignified',
          'Your pitch deserves more than a generic inbox',
        ],
      },
      {
        id: 'founders-exiting',
        eyebrow: USER_TYPE.FOUNDER.eyebrowExiting,
        headline: 'Years of building, undercut by the wrong representation.',
        description:
          "A generalist broker values your company on trailing cash flow alone. They can't articulate your IP moat, your switching costs, or the strategic value of your codebase. So your multiple suffers — and your life's work is underpriced.",
        bullets: [
          'Public exposure signals distress before a deal is done',
          'Buyers use diligence to re-trade the valuation at the last hour',
          "Your company deserves representation that understands what it's worth",
        ],
        featured: true,
      },
      {
        id: 'investors',
        eyebrow: USER_TYPE.INVESTOR.eyebrow,
        headline: 'Angel investors are drowning in unvetted noise.',
        description:
          "Serious investors — family offices, angels, micro-VCs — are time-poor. They don't have a shortage of deal flow. They have a shortage of quality deal flow they can trust.",
        bullets: [
          'Too many pitches, too little signal',
          'No one is doing the hard vetting work upfront',
          "Misaligned intros waste everyone's time",
        ],
      },
    ],
  },
  howItWorks: {
    label: 'How It Works',
    headline: {
      beforeEmphasis: 'A process built on',
      emphasis: 'rigor, not volume.',
      afterEmphasis: '',
      lineBreakBeforeEmphasis: true,
    },
    description:
      'We are selective on both sides — every founder gets a fair assessment, every investor gets curated deal flow. No noise. No bulk emails. No wasted time.',
    steps: [
      {
        id: 'apply',
        tag: '01',
        title: 'Apply',
        description: COPY.foundersAndInvestorsApply,
      },
      {
        id: 'assess',
        tag: '02',
        title: 'We Assess Personally',
        description:
          'Every application is reviewed by our team — not an algorithm. We assess potential, alignment, and overall fit before granting access.',
      },
      {
        id: 'match',
        tag: '03',
        title: 'Intelligent Deal Flow',
        description:
          'Approved founders are matched with investors whose thesis, check size, and sector focus align. Targeted, confidential introductions only.',
      },
      {
        id: 'close',
        tag: '04',
        title: 'Close With Confidence',
        description:
          'We support both parties through the process — from initial intro to term sheet or final wire — ensuring deals close with less friction.',
      },
    ],
  },
  edge: {
    label: 'Our Edge',
    quote: "We don't broker deals. We build relationships between the right people.",
    items: [
      {
        id: 'human-vetting',
        badge: 'CFA',
        title: 'Human Vetting — Not An Algorithm',
        description:
          "Every application is assessed through a rigorous personal review. We don't just pass along your pitch — we understand it well enough to vouch for it. Human judgment at every critical decision point.",
      },
      {
        id: 'raise-exit',
        badge: 'M&A',
        title: 'Raise and Exit — In One Network',
        description: COPY.raiseExitNetworkDescription,
      },
      {
        id: 'curated-matching',
        badge: '✦',
        title: 'Curated Matching — Zero Noise',
        description:
          "Our matching process maps 20+ variables — sector, stage, check size, geography, deal structure — before a single introduction is made. You only hear from us when there's a genuine fit on both sides.",
      },
    ],
  },
  audience: {
    label: 'Who This Is For',
    headline: {
      beforeEmphasis: 'Built for both',
      emphasis: 'sides of the table.',
      afterEmphasis: '',
    },
    centered: true,
    cards: [
      {
        id: 'founders',
        eyebrow: USER_TYPE.FOUNDER.eyebrow,
        headline: 'Your startup deserves the right room.',
        description:
          "We work with early-stage and growth-stage founders who are ready to raise or explore an exit — and have something real to show. We don't just pass along your pitch — we help you present it to investors who are actually looking for what you're building.",
        bullets: [
          'Pre-seed to Series A across tech, AI, fintech, and beyond',
          'Founders ready to explore an exit at $2M+ ARR or EBITDA',
          'Founders who value quality introductions over bulk outreach',
        ],
        cta: { label: USER_TYPE.FOUNDER.applyCta, href: ROUTES.apply },
        variant: 'primary',
      },
      {
        id: 'investors',
        eyebrow: USER_TYPE.INVESTOR.eyebrow,
        headline: 'Curated deal flow, not more noise.',
        description:
          'We work with angels, family offices, and micro-VCs who are serious about deploying capital — and want someone to do the heavy lifting of finding, vetting, and qualifying opportunities. Your mandate defines the filter. We do the rest.',
        bullets: [
          'Angel investors looking for vetted deal flow at seed stage',
          'Family offices and micro-VCs building sector exposure',
          'Those open to both fundraising and acquisition deal flow',
        ],
        cta: { label: USER_TYPE.INVESTOR.applyCta, href: ROUTES.apply },
        variant: 'secondary',
      },
    ],
  },
  pricing: {
    label: 'How We Get Paid',
    headline: {
      beforeEmphasis: 'You pay nothing until a',
      emphasis: 'deal closes.',
      afterEmphasis: '',
    },
    centered: true,
    description: COPY.brandEarnsOnSuccess,
    stats: [
      {
        id: 'upfront',
        value: '$0',
        label: 'Upfront Cost — Ever',
      },
      {
        id: 'success-fee',
        value: '100',
        valueSuffix: '%',
        valueSuffixClassName: 'text-3xl',
        label: 'Success-Fee Model',
      },
      {
        id: 'response-time',
        value: '5',
        valueSuffix: 'days',
        valueSuffixClassName: 'text-2xl font-serif italic text-zinc-500 tracking-normal',
        label: 'Avg. Response Time',
      },
    ],
  },
  foundingCohort: {
    badge: 'Currently Accepting',
    headline: {
      beforeEmphasis: 'Founding cohort —',
      emphasis: 'limited applications open.',
      afterEmphasis: '',
    },
    description:
      "We're onboarding our first cohort of founders and investors carefully. Every application is reviewed personally. This is your chance to be part of something from the ground up.",
    actions: [
      { label: USER_TYPE.FOUNDER.identityCta, href: buildApplyUrl(USER_TYPE.FOUNDER.slug), variant: 'primary' },
      { label: USER_TYPE.INVESTOR.identityCta, href: buildApplyUrl(USER_TYPE.INVESTOR.slug), variant: 'outline' },
    ],
    footnote: 'Spots are limited. Applications close when the cohort is full.',
  },
} as const satisfies HomePageContent;
