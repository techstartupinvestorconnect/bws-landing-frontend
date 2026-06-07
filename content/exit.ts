import { COPY } from '@/config/copy';
import { FOUNDER_INTENT } from '@/config/intents';
import { buildApplyUrl } from '@/config/routes';
import { USER_TYPE } from '@/config/users';
import type {
  DualParagraph,
  NumberedInsight,
  PageCtaContent,
  PageHeroContent,
  SectionIntro,
  SideFeature,
} from '@/types/content';

export interface ExitPageContent {
  hero: PageHeroContent;
  problem: SectionIntro & {
    paragraphs: DualParagraph;
    insights: readonly NumberedInsight[];
  };
  solution: SectionIntro & {
    description: string;
    features: readonly SideFeature[];
  };
  cta: PageCtaContent;
}

const applyExitUrl = buildApplyUrl(USER_TYPE.FOUNDER.slug, FOUNDER_INTENT.EXIT.slug);

export const exitContent = {
  hero: {
    eyebrow: USER_TYPE.FOUNDER.eyebrowSelling,
    headline: {
      beforeEmphasis: 'You built something',
      emphasis: 'worth protecting.',
      afterEmphasis: '',
      lineBreakBeforeEmphasis: true,
    },
    description: COPY.exitPageIntro,
    cta: {
      label: COPY.exploreRepresentation,
      href: applyExitUrl,
    },
    footnote:
      'Confidential. No public listing. Your identity is protected until intent and capital are verified.',
  },
  problem: {
    label: 'Where Exits Go Wrong',
    headline: {
      beforeEmphasis: 'Most exits fail before',
      emphasis: 'the market ever sees them.',
      afterEmphasis: '',
    },
    paragraphs: {
      primary:
        "The M&A process is designed to favor buyers. Founders go in unprepared, get re-traded at the 11th hour, or accept a valuation that doesn't reflect what they actually built.",
      secondary: "The problem isn't your company — it's representation that doesn't understand it.",
    },
    insights: [
      {
        id: 'broker-mismatch',
        num: '01',
        title: "Brokers who don't understand your technology",
        text: "A traditional broker will value your SaaS on trailing EBITDA alone. They cannot articulate your IP moat to a technical acquirer. So they don't — and your multiple suffers.",
      },
      {
        id: 'public-exposure',
        num: '02',
        title: "Public exposure before you're ready",
        text: 'Listing publicly signals distress. Competitors gain intelligence. Key talent starts looking elsewhere. Enterprise value erodes before a single LOI is signed.',
      },
      {
        id: 're-trading',
        num: '03',
        title: 'Re-trading during due diligence',
        text: "Buyers use diligence to find flaws and slash valuations. Founders who haven't prepared a bulletproof data room lose leverage exactly when they need it most.",
      },
    ],
  },
  solution: {
    label: COPY.brandExitModel,
    headline: {
      beforeEmphasis: "We do the acquirer's job",
      emphasis: 'before they get in the room.',
      afterEmphasis: '',
    },
    description:
      'We front-load the friction. Before your company ever enters our network, we audit it — financially and technically. We find the vulnerabilities before buyers do, close them or reframe them, and build a valuation narrative that will survive the most rigorous Private Equity diligence.',
    features: [
      {
        id: 'blind-teaser',
        title: 'The Blind Teaser Protocol',
        text: 'Your company enters the market anonymously. We represent your growth metrics, sector, and financial profile without revealing your brand, team, or URL. Competitors cannot reverse-engineer your identity.',
      },
      {
        id: 'targeted',
        title: 'Targeted, Not Broadcast',
        text: "We do not list your company publicly or blast it to a generic buyer list. We match your asset to specific acquirers — PE firms, family offices, and strategic buyers — whose stated mandate matches what you've built.",
      },
      {
        id: 'lifecycle',
        title: 'Full Lifecycle Management',
        text: 'From financial normalization to data room preparation, LOI negotiation to final definitive agreement — our team manages every stage. You focus on keeping the business running. We focus on protecting its value.',
      },
    ],
  },
  cta: {
    headline: {
      beforeEmphasis: 'Ready to explore',
      emphasis: 'what your company is worth?',
      afterEmphasis: '',
    },
    description: 'Confidential. No obligation. Every inquiry is reviewed under NDA.',
    cta: {
      label: COPY.requestRepresentation,
      href: applyExitUrl,
    },
    footnote: 'No upfront fees. No retainers. We earn only at closing.',
  },
} as const satisfies ExitPageContent;
