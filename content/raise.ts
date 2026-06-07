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
  SideFeature,
} from '@/types/content';

export interface RaisePageContent {
  hero: PageHeroContent;
  problem: SectionIntro & {
    paragraphs: DualParagraph;
    insights: readonly NumberedInsight[];
  };
  solution: SectionIntro & {
    description: string;
    features: readonly SideFeature[];
  };
  qualifying: SectionIntro & {
    description: string;
    tiers: readonly CriteriaTier[];
    footnote: string;
  };
  cta: PageCtaContent;
}

export const raiseContent = {
  hero: {
    eyebrow: USER_TYPE.FOUNDER.eyebrowRaising,
    headline: {
      beforeEmphasis: 'Your startup deserves',
      emphasis: 'the right room.',
      afterEmphasis: '',
      lineBreakBeforeEmphasis: true,
    },
    description: COPY.raisePageIntro,
    cta: {
      label: USER_TYPE.FOUNDER.applyCta,
      href: buildApplyUrl(USER_TYPE.FOUNDER.slug),
    },
    footnote: COPY.applicationReviewShort,
  },
  problem: {
    label: 'The Problem With Raising Today',
    headline: {
      beforeEmphasis: 'The funding process is',
      emphasis: 'broken by design.',
      afterEmphasis: '',
    },
    paragraphs: {
      primary:
        'Most founders spend more time fundraising than building. They send hundreds of cold emails to investors who were never the right fit. They sit through meetings with people who have no intention of writing a check. They get ghosted after promising conversations.',
      secondary:
        "The problem isn't a shortage of capital. It's a shortage of the right capital — investors who actually understand your sector, your stage, and your vision.",
    },
    insights: [
      {
        id: 'cold-outreach',
        num: '01',
        title: "Cold outreach is a numbers game you can't win",
        text: "Mass outreach to investors signals desperation, not momentum. The best founders get introduced — they don't cold pitch.",
      },
      {
        id: 'generic-platforms',
        num: '02',
        title: 'Generic platforms create generic outcomes',
        text: "When every startup looks the same in a feed, yours gets scrolled past. You're not a listing. You're a company with a real story.",
      },
      {
        id: 'misaligned-investors',
        num: '03',
        title: "Misaligned investors waste everyone's time",
        text: 'One meeting with the wrong investor costs you three weeks of follow-up, a pitch deck revision, and your momentum.',
      },
    ],
  },
  solution: {
    label: COPY.brandApproach,
    headline: {
      beforeEmphasis: 'We do the work before',
      emphasis: 'the introduction.',
      afterEmphasis: '',
    },
    description:
      "Before we ever connect you with an investor, we understand what you're building — deeply. We review your traction, your market, your team, and your thesis. Then we match you only to investors who have the mandate, the capital, and the genuine appetite for exactly what you are.",
    features: [
      {
        id: 'human-review',
        title: 'Human Review, Not an Algorithm',
        text: "Every founder application is read by a member of our team. We're not sorting you into a database. We're understanding your story well enough to tell it to the right room.",
      },
      {
        id: 'no-spam',
        title: 'No Spam. No Bulk Intros.',
        text: 'We make targeted introductions — one at a time, with context. Investors in our network trust us precisely because we never waste their time. That trust transfers directly to you.',
      },
      {
        id: 'raise-or-exit',
        title: 'Raise or Exit — Your Timeline, Not Ours',
        text: COPY.raiseExitTimeline,
      },
    ],
  },
  qualifying: {
    label: 'Qualifying Criteria',
    headline: {
      beforeEmphasis: 'Built for founders who have',
      emphasis: 'something real to show.',
      afterEmphasis: '',
    },
    centered: true,
    description:
      "We work across stages — from founders with a sharp thesis and early traction to companies scaling toward Series A. What we're looking for isn't a number. It's signal.",
    tiers: [
      {
        id: 'pre-seed',
        title: 'Pre-Seed / Seed',
        bullets: [
          'Early traction, a clear market thesis, a founding team with domain authority',
          '$0 – $1M ARR, or pre-revenue with verifiable IP or technology moat',
        ],
      },
      {
        id: 'series-a',
        title: 'Series A',
        bullets: [
          'Product-market fit demonstrated, growth metrics that tell a story',
          '$1M – $5M ARR, with a clear path to deployment of raised capital',
        ],
      },
      {
        id: 'deep-tech',
        title: 'Deep-Tech / AI',
        bullets: [
          'Pre-revenue founders with registered or patent-pending intellectual property',
          'Research-backed technology with a defensible commercial pathway',
        ],
      },
    ],
    footnote: "Not sure if you qualify? Apply anyway — we'll tell you honestly.",
  },
  cta: {
    headline: {
      beforeEmphasis: 'Ready to get in',
      emphasis: 'the right room?',
      afterEmphasis: '',
    },
    description: 'Applications are reviewed personally. Founding cohort spots are limited.',
    cta: {
      label: USER_TYPE.FOUNDER.applyCta,
      href: buildApplyUrl(USER_TYPE.FOUNDER.slug),
    },
    footnote: COPY.brandEarnsOnClose,
  },
} as const satisfies RaisePageContent;
